package nexus.workspace

import java.nio.file.Path

object WorkspacePolicy {
    data class Decision(val accepted: Boolean, val normalized: String, val reason: String)

    fun inspect(input: String): Decision {
        val value = input.trim().replace('\\', '/')
        if (value.isEmpty()) return Decision(false, "", "empty path")
        if (value.startsWith("/") || Regex("^[A-Za-z]:").containsMatchIn(value))
            return Decision(false, value, "absolute paths are not workspace-relative")
        val parts = value.split('/')
        if (parts.any { it == ".." || it == "." || it.isEmpty() })
            return Decision(false, value, "path contains an unsafe segment")
        return Decision(true, Path.of(*parts.toTypedArray()).toString(), "accepted")
    }
}
