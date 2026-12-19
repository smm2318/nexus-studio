# GitHub language detection

GitHub's repository language panel is calculated by Linguist from committed file
contents and recognized file extensions. A language listed only in JSON, README,
a workflow matrix, or documentation does not count as implementation source.

NEXUS keeps genuine source files under language-specific engine folders. The
root .gitattributes marks recognized source extensions as linguist-detectable
and marks build output as generated or vendored. It does not relabel one language
as another or manufacture source statistics.

After a push, open the repository's Languages panel and allow GitHub to refresh
its cached statistics. If a language is still absent, check that its source file
is committed on the default branch, uses a recognized extension, contains source
text, and is not classified as generated or vendored.

The language registry describes editor support. It is separate from the
repository language breakdown and does not by itself affect that breakdown.
