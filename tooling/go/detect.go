package main

import (
	"path/filepath"
	"strings"
)

func DetectLanguage(filename string, registry []Language) (Language, bool) {
	ext := strings.TrimPrefix(strings.ToLower(filepath.Ext(filename)), ".")
	for _, language := range registry {
		for _, candidate := range language.Extensions {
			if strings.EqualFold(candidate, ext) {
				return language, true
			}
		}
	}
	return Language{}, false
}
