import Task from "../models/Task.js";

//get all tasks
export const getAllTasks = async (request, response) => {
  const { filter = "today" } = request.query;
  const now = new Date();
  let startDate;
  switch (filter) {
    case "today": {
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      break;
    }
    case "week": {
      const mondayDate =
        now.getDate() - (now.getDay() - 1) - (now.getDay() === 0 ? 7 : 0);
      startDate = new Date(now.getFullYear(), now.getMonth(), mondayDate);
      break;
    }
    case "month": {
      startDate = new Date(now.getFullYear(), now.getMonth() - 1);
      break;
    }
    case "all":
    default: {
      startDate = null;
    }
  }
  const query = startDate ? { createdAt: { $gte: startDate } } : {};
  try {
    const result = await Task.aggregate([
      { $match: query },
      {
        $facet: {
          tasks: [{ $sort: { createdAt: -1 } }],
          activeCount: [{ $match: { status: "active" } }, { $count: "count" }],
          completedCount: [
            { $match: { status: "completed" } },
            { $count: "count" },
          ],
        },
      },
    ]);

    const tasks = result[0].tasks;
    const activeCount = result[0].activeCount[0]?.count || 0;
    const completedCount = result[0].completedCount[0]?.count || 0;
    response.status(200).json({ tasks, activeCount, completedCount });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    response.status(500).json({ message: "Internal server error" });
  }
};

//create new task
export const createTask = async (request, response) => {
  try {
    const { title } = request.body;
    const newTask = new Task({ title });
    const savedTask = await newTask.save();
    response.status(201).json(savedTask);
  } catch (error) {
    console.error("Error creating task:", error);
    response.status(500).json({ message: "Internal server error" });
  }
};

//update task
export const updateTask = async (req, res) => {
  try {
    const { title, status } = req.body;
    const { id } = req.params;

    const update = { title, status };
    if (status === "completed") update.completedAt = new Date();
    if (status === "active") update.completedAt = null;

    const doc = await Task.findByIdAndUpdate(id, update, { new: true });
    if (!doc) return res.status(404).json({ message: "Task not found" });
    res.json(doc);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal server error" });
  }
};

//delete task
export const deleteTask = async (request, response) => {
  try {
    const { id } = request.params;
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return response.status(404).json({ message: "Task not found" });
    }
    response.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Error deleting task:", error);
    response.status(500).json({ message: "Internal server error" });
  }
};
