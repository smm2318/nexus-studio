package main

import "testing"

func TestDefaultRegistryValid(t *testing.T) {
	if err := ValidateRegistry(DefaultRegistry()); err != nil { t.Fatalf("registry invalid: %v", err) }
}
func TestDetectLanguage(t *testing.T) {
	got, ok := DetectLanguage("server/main.go", DefaultRegistry())
	if !ok || got.ID != "go" { t.Fatalf("expected Go, got %#v, %v", got, ok) }
}
func TestRejectDuplicateIDs(t *testing.T) {
	items := []Language{{ID:"go",Name:"Go",MonacoID:"go"},{ID:"go",Name:"Go 2",MonacoID:"go"}}
	if ValidateRegistry(items) == nil { t.Fatal("expected duplicate id to fail") }
}
