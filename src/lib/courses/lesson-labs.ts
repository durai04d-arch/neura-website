import type { CodeLanguage, Course } from "./types";

export type LessonLabDefinition = {
  kind: "code" | "live-html" | "sensor" | "cloud-calc";
  language: CodeLanguage;
  task: string;
  starter: string;
  expected: string;
  hint: string;
  scenario?: "ec2" | "s3" | "lambda";
};
const code = (language: CodeLanguage, task: string, starter: string, expected: string, hint: string): LessonLabDefinition => ({ kind: "code", language, task, starter, expected, hint });
const py = (task: string, starter: string, expected: string, hint: string) => code("python", task, starter, expected, hint);
const js = (task: string, starter: string, expected: string, hint: string) => code("javascript", task, starter, expected, hint);
const html = (task: string, starter: string, hint: string): LessonLabDefinition => ({ kind: "live-html", language: "html", task, starter: `<!doctype html>\n<html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>\n${starter}\n</body></html>`, expected: "", hint });
const sensor = (task: string, hint: string): LessonLabDefinition => ({ kind: "sensor", language: "javascript", task, hint, starter: "", expected: "" });
const cloud = (scenario: "ec2" | "s3" | "lambda", task: string): LessonLabDefinition => ({ kind: "cloud-calc", language: "javascript", scenario, task, starter: "", expected: "", hint: "Compare usage and unit rates. These are editable practice rates, not current AWS prices; taxes, free tiers and additional services are excluded." });

/** Exact topic keys prevent a reordered lesson from receiving another lesson's lab. */
export const lessonLabs: Readonly<Record<string, Readonly<Record<string, LessonLabDefinition>>>> = {
  "ai-fundamentals": {
    "What is artificial intelligence?": py("Complete a rule-based spam classifier and compare its decision with the input words.", 'sample = "special offer today"\nlabel = "spam" if "offer" in sample.lower() else "normal"\nprint(label)', "spam", 'The rule checks whether "offer" appears in sample.lower(). This is keyword matching, not a trained model.'),
    "Types of AI: narrow, general and super": py("Identify which example is an existing narrow-AI application rather than hypothetical general intelligence.", 'systems = {"spam filter": "narrow", "human-level general reasoner": "hypothetical AGI"}\nprint(systems["human-level general reasoner"])', "narrow", 'Look up "spam filter".'),
    "AI, machine learning and deep learning": py("Use set membership to identify the technique shared by deep learning and machine learning.", 'ml = {"decision tree", "neural network"}\ndeep_learning = {"neural network"}\nshared = ml - deep_learning\nprint(", ".join(sorted(shared)))', "neural network", "Use the intersection operator & instead of set subtraction."),
    "Supervised and unsupervised learning": py("Classify a new reading using its nearest labelled training example.", 'training = [(10, "cold"), (30, "warm")]\nreading = 28\nnearest = training[0]\nprint(nearest[1])', "warm", "Use min(training, key=lambda row: abs(row[0] - reading)). Labels make this supervised learning."),
    "Neural networks explained": py("Compute a neuron's weighted sum and apply the ReLU activation.", 'inputs = [2, 3]\nweights = [0.5, -1]\nbias = 2\nweighted_sum = bias\nprint(max(0, weighted_sum))', "0", "Sum x * w for x, w in zip(inputs, weights), then add the bias."),
    "Deep learning in practice": py("Pass a feature through two ReLU layers of a tiny network.", 'x = 2\nhidden = max(0, x * 0.5 + 1)\noutput = hidden\nprint(float(output))', "3.0", "The second layer is max(0, hidden * 2 - 1). This demonstrates a forward pass, not training."),
    "Natural language processing": py("Normalise and tokenise a sentence before counting its words.", 'text = "Neura learns from data"\ntokens = [text]\nprint(len(tokens))', "4", "Use text.lower().split() to create tokens."),
    "AI ethics and responsible use": py("Compare approval rates for two groups to detect an unequal outcome.", 'groups = {"A": [1, 1, 0, 0], "B": [1, 0, 0, 0]}\nrates = {name: sum(values) / len(values) for name, values in groups.items()}\ngap = 0\nprint(gap)', "0.25", 'Compute abs(rates["A"] - rates["B"]). A difference calls for investigation; it alone does not prove discrimination.'),
  },
  "python-data-science": {
    "Python basics": py("Use variables and arithmetic to calculate the total price.", 'price = 12\nquantity = 3\ntotal = price\nprint(total)', "36", "Multiply price by quantity."),
    "Lists, sets and tuples": py("Remove duplicate readings using a set.", 'readings = [2, 2, 4, 6, 6]\nunique = readings\nprint(len(unique))', "3", "Use set(readings)."),
    "NumPy arrays": py("Perform element-wise scaling with a NumPy array.", 'import numpy as np\nreadings = np.array([1, 2, 3])\nscaled = readings\nprint(scaled.tolist())', "[2, 4, 6]", "Multiply the array by 2."),
    "pandas DataFrames": py("Select passing scores from a DataFrame.", 'import pandas as pd\ndf = pd.DataFrame({"name": ["Asha", "Dev", "Mira"], "score": [80, 40, 90]})\npassed = df\nprint(len(passed))', "2", 'Filter df with df["score"] >= 60.'),
    "Cleaning data": py("Remove missing and duplicate readings before computing the mean.", 'import pandas as pd\nreadings = pd.Series([10, None, 20, 20, 30])\nclean = readings.dropna()\nprint(float(clean.mean()))', "20.0", "Chain .drop_duplicates() after .dropna()."),
    "Visualising data with Matplotlib": py("Create a labelled line chart and save it as SVG in the browser's Python workspace.", 'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nx = [1, 2, 3]\ny = [2, 4, 6]\nfig, ax = plt.subplots()\n# Add a line and axis labels here.\nfig.savefig("trend.svg")\nprint(len(ax.lines))', "1", 'Use ax.plot(x, y), ax.set_xlabel("Day") and ax.set_ylabel("Reading"). The check counts plotted lines.'),
    "Statistics for data science": py("Calculate the mean of all readings.", 'readings = [2, 4, 6]\nmean = readings[0]\nprint(float(mean))', "4.0", "Use sum(readings) / len(readings)."),
    "First machine learning model with scikit-learn": py("Fit a linear regression and predict the next value.", 'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression()\nmodel.fit([[1], [2], [3]], [2, 4, 6])\nprediction = model.predict([[1]])\nprint(round(float(prediction[0]), 1))', "8.0", "Predict for [[4]] rather than [[1]]."),
  },
  "iot-essentials": {
    "What is the Internet of Things?": js("Build a device reading containing both a device ID and a measured temperature.", 'const reading = {temperature: 27};\nconsole.log(Boolean(reading.deviceId && typeof reading.temperature === "number"));', "true", 'Add deviceId: "room-1" to the reading.'),
    "IoT architecture": js("Put the IoT data flow in order: device, gateway, cloud, application.", 'const flow = ["application", "cloud", "gateway", "device"];\nconsole.log(flow.join(" -> "));', "device -> gateway -> cloud -> application", "Reverse the array before joining it."),
    "Sensors and actuators": sensor("Change the temperature and threshold to observe when the fan actuator switches on.", "A sensor measures the temperature; the actuator runs only when that reading exceeds the threshold."),
    "Microcontrollers: Arduino and ESP32": sensor("Inspect an ESP32's simulated analogue input and digital fan output as the sensor voltage changes.", "The simulated 12-bit ADC maps 0–3.3 V to 0–4095. GPIO output is HIGH only when the temperature exceeds the threshold."),
    "Wireless communication for IoT": js("Choose the wireless technology matching low-power, long-range telemetry.", 'const links = [{name: "Wi-Fi", longRange: false, lowPower: false}, {name: "LoRaWAN", longRange: true, lowPower: true}];\nconst link = links[0];\nconsole.log(link.name);', "LoRaWAN", "Find the link where both longRange and lowPower are true."),
    "MQTT messaging": js("Route a published message only to subscribers matching its topic.", 'const message = {topic: "room/temperature", payload: 29};\nconst subscriptions = ["room/humidity", "room/temperature"];\nconst delivered = subscriptions;\nconsole.log(delivered.length);', "1", "Filter subscriptions by message.topic. This is a local routing simulation, not a live broker."),
    "Edge computing": js("Filter normal readings at the device so only alerts reach the cloud.", 'const readings = [22, 28, 35, 40];\nconst alerts = readings;\nconsole.log(JSON.stringify(alerts));', "[35,40]", "Keep readings greater than 30 with filter."),
    "IoT security basics": js("Reject a device message with an invalid access token.", 'const registeredToken = "demo-device-token";\nconst suppliedToken = "invalid";\nconst authorised = true;\nconsole.log(authorised ? "ACCEPT" : "REJECT");', "REJECT", "Compare suppliedToken with registeredToken. These are dummy tokens, not real credentials."),
  },
  "web-development": {
    "How the internet works": js("Trace an HTTP request after DNS resolves the website's host.", 'const steps = ["HTTP response", "DNS lookup", "HTTP request"];\nconsole.log(steps.join(" -> "));', "DNS lookup -> HTTP request -> HTTP response", "Reorder the steps to resolve the host, send a request, then receive a response."),
    "HTML: structuring a page": html("Create a page with a heading, paragraph, list and meaningful link.", '<h1>My learning journal</h1>\n<!-- Add a paragraph, a list and a link. -->', "Use p, ul/li and a elements inside the body."),
    "CSS: styling a page": html("Style the heading and give the journal a readable layout.", '<style>body { font-family: system-ui; } /* Add your styles. */</style>\n<h1>My learning journal</h1><p>Today I learned CSS.</p>', "Try a heading colour, body margin and paragraph line-height."),
    "Flexbox and responsive layout": html("Create a flexible row that wraps when the preview gets narrow.", '<style>.row { display: block; } article { padding: 1rem; border: 1px solid; }</style>\n<div class="row"><article>HTML</article><article>CSS</article><article>JavaScript</article></div>', "Set display:flex, flex-wrap:wrap and gap on .row; give the articles flex:1 1 120px."),
    "JavaScript fundamentals": js("Filter completed tasks and count how many remain.", 'const tasks = [{done: true}, {done: false}, {done: false}];\nconst remaining = tasks.length;\nconsole.log(remaining);', "2", "Use tasks.filter(task => !task.done).length."),
    "Working with the DOM": html("Make the button update the heading when clicked.", '<h1 id="message">Ready</h1>\n<button id="start">Start</button>\n<script>\ndocument.querySelector("#start").addEventListener("click", () => {\n  // Change the message text here.\n});\n</script>', 'Set document.querySelector("#message").textContent = "Started".'),
    "Git and GitHub": js("Simulate staging a changed file before a commit records it.", 'const working = ["index.html"];\nconst staged = [];\nconst commit = [...staged];\nconsole.log(commit.join(", "));', "index.html", "Copy working into staged before creating commit. This models staging; it does not run Git or contact GitHub."),
    "React basics": html("Model a state-driven counter with a render function in this browser preview.", '<button id="increment">Increment</button><p id="count"></p>\n<script>\nlet count = 0;\nconst render = () => { document.querySelector("#count").textContent = count; };\ndocument.querySelector("#increment").onclick = () => { /* update count and render */ };\nrender();\n</script>', "Add count += 1; render(); to the handler. This vanilla-JavaScript model demonstrates React's state/render concept; it is not a React runtime."),
    "Node.js and Express": js("Model an Express-style route handler for GET /tasks without starting a server.", 'const request = {method: "GET", path: "/tasks"};\nconst matches = false;\nconsole.log(matches ? 200 : 404);', "200", 'Match both request.method === "GET" and request.path === "/tasks". This runs locally, not in Node.'),
    "REST APIs": js("Select the HTTP method for updating an existing task.", 'const methods = {read: "GET", create: "POST", update: "PATCH", remove: "DELETE"};\nconsole.log(methods.read);', "PATCH", "Look up methods.update."),
  },
  "cloud-aws": {
    "What is cloud computing?": js("Classify a rented virtual server using the cloud service model.", 'const services = {"virtual server": "IaaS", "managed runtime": "PaaS", "hosted email": "SaaS"};\nconsole.log(services["hosted email"]);', "IaaS", 'Look up "virtual server".'),
    "AWS global infrastructure": js("Distribute replicas across distinct availability zones inside one region.", 'const replicas = [{region: "demo-region", zone: "zone-a"}, {region: "demo-region", zone: "zone-a"}];\nconsole.log(new Set(replicas.map(r => r.zone)).size);', "2", 'Change the second replica to "zone-b".'),
    "Identity and access with IAM": js("Enforce a least-privilege read-only policy on a storage request.", 'const allowed = ["s3:GetObject"];\nconst requested = "s3:DeleteObject";\nconst permitted = true;\nconsole.log(permitted ? "ALLOW" : "DENY");', "DENY", "Use allowed.includes(requested). This is a policy simulation, not an AWS IAM evaluation."),
    "Virtual servers with EC2": cloud("ec2", "Compare a virtual-server estimate as instance count, running hours and hourly rate change."),
    "Object storage with S3": cloud("s3", "Estimate monthly object-storage charges from stored gigabytes and a per-GB-month rate."),
    "Networking with VPC": js("Keep the database in a private subnet without a public route.", 'const databaseSubnet = {publicIp: true, routeToInternetGateway: true};\nconsole.log(!databaseSubnet.publicIp && !databaseSubnet.routeToInternetGateway ? "PRIVATE" : "PUBLIC");', "PRIVATE", "Set both publicIp and routeToInternetGateway to false. This simplified model covers public reachability only."),
    "Databases: RDS and DynamoDB": js("Choose the relational database for a workload requiring joins.", 'const services = [{name: "RDS", joins: true}, {name: "DynamoDB", joins: false}];\nconsole.log(services[1].name);', "RDS", "Find the service with joins: true."),
    "Serverless with Lambda": cloud("lambda", "Estimate the compute portion of Lambda charges from invocations, duration and allocated memory."),
  },
};

export function getLessonLab(course: Course, lessonNumber: number): LessonLabDefinition | undefined {
  const lesson = course.lessons[lessonNumber - 1];
  return lesson ? lessonLabs[course.id]?.[lesson.title] : undefined;
}

export function sensorReading(temperature: number, threshold: number) {
  const voltage = Math.max(0, Math.min(3.3, temperature / 100 * 3.3));
  return { voltage, adc: Math.round(voltage / 3.3 * 4095), fanOn: temperature > threshold };
}
export function cloudEstimate(units: number, usage: number, rate: number) {
  if (![units, usage, rate].every(value => Number.isFinite(value) && value >= 0)) throw new Error("Use non-negative finite values.");
  return units * usage * rate;
}
