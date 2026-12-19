package main

type Language struct {
	ID         string   `json:"id"`
	Name       string   `json:"name"`
	Extensions []string `json:"extensions"`
	MonacoID   string   `json:"monacoId"`
}

func DefaultRegistry() []Language {
	return []Language{
		{ID:"go", Name:"Go", Extensions:[]string{"go"}, MonacoID:"go"},
		{ID:"rust", Name:"Rust", Extensions:[]string{"rs"}, MonacoID:"rust"},
		{ID:"python", Name:"Python", Extensions:[]string{"py","pyw"}, MonacoID:"python"},
		{ID:"typescript", Name:"TypeScript", Extensions:[]string{"ts","tsx"}, MonacoID:"typescript"},
		{ID:"javascript", Name:"JavaScript", Extensions:[]string{"js","jsx","mjs","cjs"}, MonacoID:"javascript"},
		{ID:"c", Name:"C", Extensions:[]string{"c","h"}, MonacoID:"c"},
		{ID:"cpp", Name:"C++", Extensions:[]string{"cpp","cc","cxx","hpp"}, MonacoID:"cpp"},
		{ID:"csharp", Name:"C#", Extensions:[]string{"cs"}, MonacoID:"csharp"},
		{ID:"java", Name:"Java", Extensions:[]string{"java"}, MonacoID:"java"},
		{ID:"kotlin", Name:"Kotlin", Extensions:[]string{"kt","kts"}, MonacoID:"kotlin"},
		{ID:"swift", Name:"Swift", Extensions:[]string{"swift"}, MonacoID:"swift"},
		{ID:"php", Name:"PHP", Extensions:[]string{"php"}, MonacoID:"php"},
		{ID:"ruby", Name:"Ruby", Extensions:[]string{"rb"}, MonacoID:"ruby"},
		{ID:"lua", Name:"Lua", Extensions:[]string{"lua"}, MonacoID:"lua"},
		{ID:"dart", Name:"Dart", Extensions:[]string{"dart"}, MonacoID:"dart"},
		{ID:"scala", Name:"Scala", Extensions:[]string{"scala"}, MonacoID:"scala"},
		{ID:"r", Name:"R", Extensions:[]string{"r"}, MonacoID:"r"},
		{ID:"elixir", Name:"Elixir", Extensions:[]string{"ex","exs"}, MonacoID:"elixir"},
		{ID:"haskell", Name:"Haskell", Extensions:[]string{"hs"}, MonacoID:"haskell"},
		{ID:"perl", Name:"Perl", Extensions:[]string{"pl","pm"}, MonacoID:"perl"},
	}
}
