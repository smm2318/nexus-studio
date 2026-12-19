#include <filesystem>
#include <iostream>
#include <string>

namespace fs = std::filesystem;

bool is_safe_relative_path(const std::string& value) {
    if (value.empty()) return false;
    const fs::path path(value);
    if (path.is_absolute() || path.has_root_name() || path.has_root_directory()) return false;
    if (value.find(':') != std::string::npos) return false;
    std::string segment;
    for (char character : value) {
        if (character == '/' || character == '\\\\') {
            if (segment == ".." || segment == ".") return false;
            segment.clear();
        } else {
            segment.push_back(character);
        }
    }
    if (segment == ".." || segment == ".") return false;
    return true;
}

int main(int argc, char** argv) {
    if (argc != 2) {
        std::cerr << "usage: nexus-workspace-guard <relative-path>\n";
        return 2;
    }
    const bool safe = is_safe_relative_path(argv[1]);
    std::cout << (safe ? "SAFE" : "REJECTED") << '\n';
    return safe ? 0 : 1;
}
