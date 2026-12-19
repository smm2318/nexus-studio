#!/usr/bin/env ruby
require "json"
require "digest"

root = File.expand_path("../..", __dir__)
registry_path = File.join(root, "languages", "registry.json")
registry = JSON.parse(File.read(registry_path, encoding: "UTF-8"))
languages = registry.fetch("languages")
ids = languages.map { |language| language.fetch("id") }

abort "duplicate language IDs" unless ids.uniq.length == ids.length

manifest = {
  product: "NEXUS Studio",
  version: JSON.parse(File.read(File.join(root, "package.json"))).fetch("version"),
  language_count: languages.length,
  registry_sha256: Digest::SHA256.file(registry_path).hexdigest,
  languages: ids.sort
}
puts JSON.pretty_generate(manifest)
