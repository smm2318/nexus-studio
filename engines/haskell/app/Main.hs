module Main where

import Nexus.Registry

main :: IO ()
main =
  let registry =
        [ Language "typescript" "TypeScript" [".ts", ".tsx"]
        , Language "rust" "Rust" [".rs"]
        , Language "python" "Python" [".py"]
        ]
  in case validateRegistry registry of
       Left problem -> putStrLn ("Registry error: " ++ problem)
       Right languages -> putStrLn ("Validated " ++ show (length languages) ++ " language profiles")
