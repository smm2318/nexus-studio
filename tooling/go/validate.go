package main

import (
	"fmt"
	"strings"
)

func ValidateRegistry(registry []Language) error {
	ids := make(map[string]bool)
	extensions := make(map[string]string)
	for _, language := range registry {
		id := strings.TrimSpace(language.ID)
		if id == "" || strings.TrimSpace(language.Name) == "" || strings.TrimSpace(language.MonacoID) == "" {
			return fmt.Errorf("language id, name and Monaco id are required")
		}
		if ids[id] {
			return fmt.Errorf("duplicate language id: %s", id)
		}
		ids[id] = true
		for _, extension := range language.Extensions {
			ext := strings.TrimPrefix(strings.ToLower(strings.TrimSpace(extension)), ".")
			if ext == "" {
				return fmt.Errorf("empty extension for language %s", id)
			}
			if previous, exists := extensions[ext]; exists && previous != id {
				return fmt.Errorf("extension %s is assigned to both %s and %s", ext, previous, id)
			}
			extensions[ext] = id
		}
	}
	return nil
}
