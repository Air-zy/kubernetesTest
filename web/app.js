// Grab the page elements that JavaScript will update after API calls finish.
const healthOutput = document.querySelector("#health");
const tasksOutput = document.querySelector("#tasks");
const refreshButton = document.querySelector("#refresh");

// Load data from the backend API and render it into the page.
async function loadData() {
  // Give immediate feedback while the network requests are in flight.
  healthOutput.textContent = "Loading...";
  tasksOutput.innerHTML = "";

  // Request both endpoints at the same time. This is faster than waiting for
  // /health to finish before starting /tasks.
  const [healthResponse, tasksResponse] = await Promise.all([
    // These URLs are relative to the frontend origin. Nginx forwards /api/*
    // traffic to the backend container/Service.
    fetch("/api/health"),
    fetch("/api/tasks"),
  ]);

  // fetch() only throws on network failures, not HTTP error status codes, so
  // explicitly fail if either endpoint returns a non-2xx response.
  if (!healthResponse.ok || !tasksResponse.ok) {
    throw new Error("API returned an error response");
  }

  // Convert JSON response bodies into JavaScript objects.
  const health = await healthResponse.json();
  const taskData = await tasksResponse.json();

  // Pretty-print health JSON so students can see environment and hostname.
  healthOutput.textContent = JSON.stringify(health, null, 2);

  // Render each task returned by the API as a list item.
  for (const task of taskData.tasks) {
    const item = document.createElement("li");
    item.textContent = `${task.title} - ${task.status}`;
    tasksOutput.appendChild(item);
  }

  // Show which backend instance served the request. This becomes interesting
  // after Kubernetes scales the API to multiple Pods.
  const servedBy = document.createElement("li");
  servedBy.textContent = `API pod/container: ${taskData.servedBy}`;
  tasksOutput.appendChild(servedBy);
}

// Let the presenter refresh data without reloading the whole page.
refreshButton.addEventListener("click", () => {
  loadData().catch((error) => {
    healthOutput.textContent = `Could not reach API: ${error.message}`;
  });
});

// Load data immediately when the page first opens.
loadData().catch((error) => {
  healthOutput.textContent = `Could not reach API: ${error.message}`;
});
