ExUnit.start()

defmodule Nexus.TaskGraphTest do
  use ExUnit.Case
  alias Nexus.TaskGraph

  test "orders dependencies before dependents" do
    assert {:ok, ["compile", "package", "release"]} ==
      TaskGraph.order(%{"release" => ["package"], "package" => ["compile"], "compile" => []})
  end

  test "rejects cycles" do
    assert {:error, :cycle} == TaskGraph.order(%{"a" => ["b"], "b" => ["a"]})
  end

  test "reports missing dependencies" do
    assert {:error, {:unknown_dependency, "missing"}} == TaskGraph.order(%{"a" => ["missing"]})
  end
end
