# Run from anywhere with Ruby and its bundled YAML parser.
require 'yaml'
require 'uri'
require 'pathname'
Dir.chdir(File.expand_path('..', __dir__))

def check(ok, message)
  abort message unless ok
end

def parse_yaml(text, path)
  YAML.safe_load(text)
rescue Psych::Exception => e
  abort "#{path}: #{e.message}"
end

%w[README.md LICENSE SKILL.md agents/openai.yaml CHANGELOG.md
   tests/examples.cjs tests/package.json tests/package-lock.json
   assets/bakery.html assets/estimate.html assets/bakery.css
   assets/pickup.html assets/pickup.js assets/pickup.css tests/pickup.cjs
   assets/schedule.html assets/schedule.js tests/server.cjs tests/workflows.cjs
   tests/evaluation-scenarios.md CONTRIBUTING.md SECURITY.md CODE_OF_CONDUCT.md
   .github/PULL_REQUEST_TEMPLATE.md .github/workflows/validate.yml].each do |path|
  check(File.file?(path) && File.size?(path), "Missing or empty file: #{path}")
end
%w[assets/*.html references/*.md .github/ISSUE_TEMPLATE/*.yml].each do |pattern|
  check(!Dir.glob(pattern).empty?, "Missing files: #{pattern}")
end

%w[accessibility bug documentation feature localization testing].each do |name|
  check(File.file?(".github/ISSUE_TEMPLATE/#{name}.yml"), "Missing #{name} issue form")
end

header = File.read('SKILL.md')[/\A---\r?\n(.*?)^---\s*$/m, 1]
check(header, 'Missing SKILL.md front matter')
skill = parse_yaml(header, 'SKILL.md')
check(skill.is_a?(Hash) && skill['name'] == 'xezom-web-accessibility', 'Incorrect skill name')
desc = skill['description']
check(desc.is_a?(String) && desc.strip.size.between?(1, 1024), 'Invalid skill description')

files = Dir.glob('**/*', File::FNM_DOTMATCH).reject { |p| p.start_with?('.git/', 'tests/node_modules/') || !File.file?(p) }
files.grep(/\.ya?ml$/i).each do |path|
  data = parse_yaml(File.read(path), path)
  check(data.is_a?(Hash), "#{path}: expected YAML mapping")
  if path.start_with?('.github/ISSUE_TEMPLATE/') && File.basename(path) != 'config.yml'
    check(%w[name description body].all? { |k| data.key?(k) } && data['body'].is_a?(Array), "#{path}: invalid issue form")
  end
end
ui = parse_yaml(File.read('agents/openai.yaml'), 'agents/openai.yaml')
check(ui.dig('interface', 'short_description').to_s.size.between?(25, 64), 'Invalid short description')
check(ui.dig('interface', 'default_prompt').to_s.include?('$' + skill['name']), 'Missing skill invocation')
check(ui.dig('policy', 'allow_implicit_invocation') == true, 'Automatic selection must be enabled')

# Check relative inline Markdown paths. Check simple section links in our own guides too.
root = Pathname.pwd.realpath
files.grep(/\.md$/i).each do |path|
  File.foreach(path).with_index(1) do |line, n|
    line.scan(/\]\(([^\s)]+)\)/).flatten.each do |url|
      next if url.match?(/\A(?:[a-z][a-z0-9+.\-]*:)/i)
      path_part, fragment = url.split('#', 2)
      local = URI::DEFAULT_PARSER.unescape(path_part.split('?', 2).first.to_s)
      dest = local.empty? ? Pathname.new(path) : Pathname.new(path).dirname.join(local)
      check(!Pathname.new(local).absolute? && dest.file? && !dest.realpath.relative_path_from(root).each_filename.first.eql?('..'),
            "#{path}:#{n}: missing or external local path #{url}")
      if fragment && dest.extname == '.md'
        headings = dest.readlines.grep(/^#+ /).map { |s| s.sub(/^#+ /, '').strip.downcase.gsub(/[^a-z0-9 -]/, '').tr(' ', '-') }
        check(headings.include?(fragment), "#{path}:#{n}: missing section #{url}")
      end
    end
  end
end
puts 'Skill metadata, structure, YAML and local Markdown paths passed.'
