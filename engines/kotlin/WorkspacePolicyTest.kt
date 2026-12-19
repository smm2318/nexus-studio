package nexus.workspace

fun main() {
    check(WorkspacePolicy.inspect("src/App.kt").accepted)
    check(!WorkspacePolicy.inspect("../outside").accepted)
    check(!WorkspacePolicy.inspect("C:/outside").accepted)
    check(!WorkspacePolicy.inspect("").accepted)
    println("Kotlin workspace policy: all checks passed")
}
