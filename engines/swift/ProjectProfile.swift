import Foundation

struct LanguageRegistry: Decodable {
    struct Language: Decodable {
        let id: String
        let name: String
    }
    let languages: [Language]
}

let registryPath = CommandLine.arguments.dropFirst().first ?? "languages/registry.json"
let url = URL(fileURLWithPath: registryPath)
do {
    let data = try Data(contentsOf: url)
    let registry = try JSONDecoder().decode(LanguageRegistry.self, from: data)
    let ids = registry.languages.map(\.id)
    guard Set(ids).count == ids.count else {
        fputs("Duplicate language identifiers found.\n", stderr)
        exit(1)
    }
    print("Swift inspector: \(registry.languages.count) languages validated.")
} catch {
    fputs("Registry inspection failed: \(error)\n", stderr)
    exit(2)
}
