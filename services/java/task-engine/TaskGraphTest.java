package nexus.taskengine;

import java.util.*;

public final class TaskGraphTest {
    public static void main(String[] args) {
        Map<String, List<String>> graph = new LinkedHashMap<>();
        graph.put("scan", List.of());
        graph.put("compile", List.of("scan"));
        graph.put("test", List.of("compile"));
        List<String> order = TaskGraph.executionOrder(graph);
        if (!order.equals(List.of("scan", "compile", "test"))) {
            throw new AssertionError("Unexpected task order: " + order);
        }

        Map<String, List<String>> cyclic = new LinkedHashMap<>();
        cyclic.put("a", List.of("b"));
        cyclic.put("b", List.of("a"));
        try {
            TaskGraph.executionOrder(cyclic);
            throw new AssertionError("Cycle was not rejected");
        } catch (IllegalStateException expected) {
            System.out.println("TaskGraph tests passed");
        }
    }
}
