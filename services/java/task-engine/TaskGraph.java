package nexus.taskengine;

import java.util.*;

public final class TaskGraph {
    private TaskGraph() {}

    public static List<String> executionOrder(Map<String, List<String>> dependencies) {
        Map<String, Integer> indegree = new LinkedHashMap<>();
        Map<String, List<String>> dependents = new LinkedHashMap<>();
        for (String task : dependencies.keySet()) {
            indegree.put(task, 0);
            dependents.put(task, new ArrayList<>());
        }
        for (var entry : dependencies.entrySet()) {
            for (String dependency : entry.getValue()) {
                if (!dependencies.containsKey(dependency)) {
                    throw new IllegalArgumentException("Unknown dependency: " + dependency);
                }
                indegree.put(entry.getKey(), indegree.get(entry.getKey()) + 1);
                dependents.get(dependency).add(entry.getKey());
            }
        }
        Queue<String> ready = new ArrayDeque<>();
        indegree.forEach((task, degree) -> { if (degree == 0) ready.add(task); });
        List<String> order = new ArrayList<>();
        while (!ready.isEmpty()) {
            String task = ready.remove();
            order.add(task);
            for (String dependent : dependents.get(task)) {
                int next = indegree.merge(dependent, -1, Integer::sum);
                if (next == 0) ready.add(dependent);
            }
        }
        if (order.size() != dependencies.size()) {
            throw new IllegalStateException("Task dependency cycle detected");
        }
        return List.copyOf(order);
    }

    public static void main(String[] args) {
        Map<String, List<String>> graph = new LinkedHashMap<>();
        graph.put("scan", List.of());
        graph.put("compile", List.of("scan"));
        graph.put("package", List.of("compile"));
        System.out.println(String.join(" -> ", executionOrder(graph)));
    }
}
