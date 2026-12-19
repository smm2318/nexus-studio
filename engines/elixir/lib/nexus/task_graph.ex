defmodule Nexus.TaskGraph do
  @moduledoc "Deterministic dependency ordering for workspace tasks."

  def order(tasks) when is_map(tasks) do
    keys = Map.keys(tasks) |> Enum.sort()
    case validate_dependencies(tasks, keys) do
      :ok -> visit_all(keys, tasks, MapSet.new(), MapSet.new(), [])
      error -> error
    end
  end

  defp validate_dependencies(tasks, keys) do
    Enum.reduce_while(keys, :ok, fn key, :ok ->
      case Enum.find(Map.get(tasks, key, []), fn dep -> not Map.has_key?(tasks, dep) end) do
        nil -> {:cont, :ok}
        missing -> {:halt, {:error, {:unknown_dependency, missing}}}
      end
    end)
  end

  defp visit_all([], _tasks, _done, _active, output), do: {:ok, Enum.reverse(output)}
  defp visit_all([key | rest], tasks, done, active, output) do
    case visit(key, tasks, done, active, output) do
      {:ok, next_done, next_output} -> visit_all(rest, tasks, next_done, active, next_output)
      error -> error
    end
  end

  defp visit(key, tasks, done, active, output) do
    cond do
      MapSet.member?(done, key) -> {:ok, done, output}
      MapSet.member?(active, key) -> {:error, :cycle}
      true ->
        next_active = MapSet.put(active, key)
        Enum.reduce_while(Map.get(tasks, key, []) |> Enum.sort(), {:ok, done, output}, fn dep, {:ok, d, o} ->
          case visit(dep, tasks, d, next_active, o) do
            {:ok, d2, o2} -> {:cont, {:ok, d2, o2}}
            error -> {:halt, error}
          end
        end)
        |> case do
          {:ok, d, o} -> {:ok, MapSet.put(d, key), [key | o]}
          error -> error
        end
    end
  end
end
