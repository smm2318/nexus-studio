package main

import (
	"encoding/json"
	"fmt"
	"os"
)

func main() {
	registry := DefaultRegistry()
	if err := ValidateRegistry(registry); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	encoder := json.NewEncoder(os.Stdout)
	encoder.SetIndent("", "  ")
	if err := encoder.Encode(registry); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}
