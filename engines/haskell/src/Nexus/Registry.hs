module Nexus.Registry (Language(..), validateRegistry) where

import Data.Char (isAsciiLower, isDigit)

data Language = Language
  { languageId :: String
  , displayName :: String
  , extensions :: [String]
  } deriving (Eq, Show)

validateRegistry :: [Language] -> Either String [Language]
validateRegistry entries
  | null entries = Left "registry cannot be empty"
  | any invalidId entries = Left "language identifiers must be lowercase ASCII tokens"
  | hasDuplicates (map languageId entries) = Left "language identifiers must be unique"
  | any (null . extensions) entries = Left "every language needs at least one extension"
  | otherwise = Right entries
  where
    invalidId item = null (languageId item) ||
      any (\c -> not (isAsciiLower c || isDigit c || c == '-' || c == '_')) (languageId item)
    hasDuplicates values = length values /= length (unique values)
    unique = foldr (\value acc -> if elem value acc then acc else value : acc) []
