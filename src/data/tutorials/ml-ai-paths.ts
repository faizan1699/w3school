import { createChapters } from "./helpers";

export const MACHINE_LEARNING_CHAPTERS = createChapters([
  {
    id: "ml-intro",
    title: "Machine Learning Introduction",
    section: "Machine Learning Tutorial",
    summary: "Understand how models learn from examples and make predictions from data.",
    sections: [
      {
        heading: "What is machine learning?",
        description: [
          "Machine learning teaches computers to find patterns in data instead of following only hand-written rules.",
          "Supervised learning uses labeled examples. Unsupervised learning looks for structure without labels. Reinforcement learning learns from rewards.",
        ],
        code: `from sklearn.linear_model import LinearRegression\n\nmodel = LinearRegression()\nmodel.fit([[1], [2], [3]], [2, 4, 6])\nprint(model.predict([[4]]))`,
        output: "[8.]",
        exercise: {
          question: "Which learning style uses labeled examples?",
          codeSnippet: "___ learning maps inputs to known answers.",
          correctAnswer: "Supervised",
          hint: "A teacher provides the correct answers.",
        },
      },
      {
        heading: "Features and labels",
        description: [
          "Features are the input measurements. Labels are the answers the model should learn to predict.",
          "Good features are relevant, measurable, and available when predictions are made. Data quality matters as much as model choice.",
        ],
        code: `features = [[1200, 3], [1500, 4], [900, 2]]\nlabels = [250000, 320000, 190000]\nprint("Training rows:", len(features))`,
        output: "Training rows: 3",
        exercise: {
          question: "What do we call the input columns used by a model?",
          codeSnippet: "The input columns are called ___.",
          correctAnswer: "features",
          hint: "They describe each example.",
        },
      },
    ],
  },
  {
    id: "ml-advanced",
    title: "Machine Learning Evaluation",
    section: "Machine Learning Advanced Topics",
    summary: "Split data correctly, measure model quality, and recognize overfitting.",
    sections: [
      {
        heading: "Train/test split",
        description: [
          "Evaluate a model on data it did not train on. A train/test split simulates how the model will behave on new examples.",
          "Never tune against the test set. Use a validation set or cross-validation for model selection.",
        ],
        code: `from sklearn.model_selection import train_test_split\n\nX_train, X_test, y_train, y_test = train_test_split(\n    features, labels, test_size=0.2, random_state=42\n)\nprint(len(X_train), len(X_test))`,
        output: "2 1",
        exercise: {
          question: "Why do we keep a separate test set?",
          codeSnippet: "We test on ___ data.",
          correctAnswer: "unseen",
          hint: "The model should not memorize the answers.",
        },
      },
      {
        heading: "Metrics and overfitting",
        description: [
          "Choose a metric that matches the goal: accuracy for balanced classes, precision/recall for rare events, or mean absolute error for regression.",
          "Overfitting happens when training performance is much better than validation performance. Simplify the model, add data, or regularize.",
        ],
        code: `from sklearn.metrics import mean_absolute_error\n\npredictions = [200000, 310000, 205000]\nprint(mean_absolute_error(labels, predictions))`,
        output: "15000.0",
        exercise: {
          question: "What problem occurs when a model memorizes training data?",
          codeSnippet: "The model is ___-fitting.",
          correctAnswer: "over",
          hint: "It performs poorly on new data.",
        },
      },
    ],
  },
  {
  "id": "ml-feature-engineering",
  "title": "Machine Learning Feature Engineering",
  "section": "Machine Learning Tutorial",
  "summary": "Prepare numeric and categorical features with scaling, encoding, and leakage-safe pipelines.",
  "sections": [
    {
      "heading": "Building preprocessing pipelines",
      "description": [
        "Feature engineering turns raw columns into signals a model can use, such as scaled numbers and one-hot encoded categories.",
        "Fit preprocessing steps only on the training split, then reuse the fitted transformer on validation and test data.",
        "A scikit-learn Pipeline keeps preprocessing and the estimator together so cross-validation repeats the same steps safely."
      ],
      "code": "from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LogisticRegression\n\npreprocess = ColumnTransformer([\n    (\"num\", StandardScaler(), [\"age\", \"score\"]),\n    (\"cat\", OneHotEncoder(handle_unknown=\"ignore\"), [\"city\"]),\n])\nmodel = Pipeline([(\"prep\", preprocess), (\"clf\", LogisticRegression())])\nmodel.fit(train_features, train_labels)",
      "output": "A pipeline that scales numeric columns, encodes city, and trains a classifier.",
      "notes": [
        "Create new features only from information available at prediction time to avoid data leakage.",
        "Use handle_unknown=\"ignore\" on OneHotEncoder so unseen categories do not break production inference."
      ],
      "exercise": {
        "question": "Which scikit-learn transformer one-hot encodes categorical columns?",
        "codeSnippet": "(\"cat\", ___(handle_unknown=\"ignore\"), [\"city\"])",
        "correctAnswer": "OneHotEncoder",
        "hint": "The name describes creating one binary column per category."
      }
    }
  ]
},
  {
    "id": "ml-deployment",
    "title": "Machine Learning Deployment & Monitoring",
    "section": "Machine Learning Tutorial",
    "summary": "Serve trained models safely and monitor data drift, performance, and rollback signals.",
    "sections": [
      {
        "heading": "Serving and watching a model in production",
        "description": [
          "Package preprocessing and the trained model together as one pipeline so training and serving transformations stay identical.",
          "Expose predictions behind an API that validates input shapes and returns the model version alongside each result.",
          "Log input distributions, prediction counts, and outcome metrics so you can detect data drift and roll back a bad release."
        ],
        "code": "from fastapi import FastAPI\nimport joblib\n\napp = FastAPI()\nmodel = joblib.load(\"models/score_predictor.joblib\")\n\n@app.post(\"/predict\")\ndef predict(features: dict):\n    score = model.predict([features[\"values\"]])[0]\n    return {\"score\": float(score), \"model_version\": \"v1.2\"}",
        "output": "POST /predict returns JSON such as {\"score\": 0.86, \"model_version\": \"v1.2\"}.",
        "notes": [
          "Track offline evaluation metrics before release and compare them with live performance after deployment.",
          "Keep a versioned model registry and a simple rollback path so a regression can be reverted quickly."
        ],
        "exercise": {
          "question": "Which term describes live input data shifting away from the training distribution over time?",
          "codeSnippet": "monitor(metric=\"___\", baseline=train_features)",
          "correctAnswer": "data drift",
          "hint": "It happens when production inputs change from what the model learned."
        }
      }
    ]
  },
  {
  "id": "ml-time-series",
  "title": "Machine Learning for Time Series",
  "section": "Machine Learning Tutorial",
  "summary": "Build and evaluate time-ordered forecasts with lag features and careful train/test splits.",
  "sections": [
    {
      "heading": "Respecting time order in forecasts",
      "description": [
        "Time series data is ordered, so random train/test splits leak future information into training.",
        "Lag features such as yesterday's value give a model historical context without looking ahead.",
        "Evaluate forecasts with time-aware backtests and metrics such as mean absolute error."
      ],
      "code": "import pandas as pd\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\n\nseries = pd.Series(\n    [12, 15, 14, 18, 20, 19, 23, 25],\n    index=pd.date_range(\"2026-01-01\", periods=8, freq=\"D\"),\n)\n\nframe = pd.DataFrame({\n    \"value\": series,\n    \"lag_1\": series.shift(1),\n    \"lag_2\": series.shift(2),\n}).dropna()\n\ntrain = frame.iloc[:-2]\ntest = frame.iloc[-2:]\nfeatures = [\"lag_1\", \"lag_2\"]\n\nmodel = RandomForestRegressor(random_state=42)\nmodel.fit(train[features], train[\"value\"])\npredictions = model.predict(test[features])\nprint(round(mean_absolute_error(test[\"value\"], predictions), 2))",
      "output": "Trains a lag-based forecaster and prints mean absolute error on the last two observations.",
      "notes": [
        "Keep the most recent observations as a holdout set that mimics real forecasting conditions.",
        "Consider trend, seasonality, and external drivers before adding more complex models."
      ],
      "exercise": {
        "question": "Which pandas method creates previous-day features from a time-ordered series?",
        "codeSnippet": "frame[\"lag_1\"] = series.___(1)",
        "correctAnswer": "shift",
        "hint": "It moves observations down by a number of periods."
      }
    }
  ]
},
  {
    "id": "ml-recommenders",
    "title": "Machine Learning Recommender Systems",
    "section": "Machine Learning Tutorial",
    "summary": "Build recommender systems with collaborative filtering, content features, ranking, and careful evaluation.",
    "sections": [
      {
        "heading": "Collaborative filtering and similarity",
        "description": [
          "Collaborative filtering predicts preferences from interaction patterns, such as which users viewed, liked, or completed the same items.",
          "Item-based similarity compares rating vectors with cosine similarity or Pearson correlation; recommend items similar to those a user already liked.",
          "Sparse implicit feedback such as clicks needs confidence weighting or matrix factorization because missing entries are not necessarily negative ratings."
        ],
        "code": "import numpy as np\n\n# Rows: users; columns: lessons; 0 means no interaction\nratings = np.array([\n    [5, 4, 0, 1, 0],\n    [4, 0, 4, 0, 1],\n    [0, 4, 5, 0, 0],\n    [1, 0, 0, 5, 4],\n], dtype=float)\n\ndef cosine_similarity(a, b):\n    denominator = np.linalg.norm(a) * np.linalg.norm(b)\n    return float(a @ b / denominator) if denominator else 0.0\n\ntarget_item = 0\nscores = []\nfor item in range(1, ratings.shape[1]):\n    similarity = cosine_similarity(ratings[:, target_item], ratings[:, item])\n    scores.append((item, round(similarity, 3)))\n\nprint(sorted(scores, key=lambda pair: pair[1], reverse=True))",
        "output": "[(1, 0.546), (2, 0.386), (3, 0.303), (4, 0.299)]",
        "notes": [
          "Popularity bias makes active users and popular items dominate; evaluate coverage and novelty to ensure the recommender serves diverse content.",
          "Handle cold start with content features or onboarding preferences when a new user or item has little interaction history."
        ],
        "exercise": {
          "question": "Which similarity measure compares two rating vectors using the cosine of their angle?",
          "codeSnippet": "score = ___(user_vector, item_vector)  # dot product divided by norms",
          "correctAnswer": "cosine_similarity",
          "hint": "The metric name comes from the cosine formula."
        }
      },
      {
        "heading": "Ranking, evaluation, and feedback loops",
        "description": [
          "Separate candidate generation from ranking: first retrieve many plausible items cheaply, then score and rank the top candidates for each user.",
          "Evaluate with ranking metrics such as precision@k, recall@k, and NDCG, and compare against a popularity baseline using offline and online experiments.",
          "Feedback loops reinforce what the system already shows, so include exploration, diversity, and human oversight to avoid narrowing recommendations."
        ],
        "code": "def precision_at_k(recommended, relevant, k):\n    top_k = recommended[:k]\n    if not top_k:\n        return 0.0\n    hits = sum(1 for item in top_k if item in relevant)\n    return hits / len(top_k)\n\ndef recall_at_k(recommended, relevant, k):\n    top_k = recommended[:k]\n    if not relevant:\n        return 0.0\n    hits = sum(1 for item in top_k if item in relevant)\n    return hits / len(relevant)\n\nrecommended = [\"sql\", \"python\", \"html\", \"rust\"]\nrelevant = {\"sql\", \"python\", \"css\"}\n\nprint(\"precision@3:\", round(precision_at_k(recommended, relevant, 3), 2))\nprint(\"recall@3:\", round(recall_at_k(recommended, relevant, 3), 2))",
        "output": "precision@3: 0.67\nrecall@3: 0.67",
        "notes": [
          "Precision@k measures how many shown recommendations were relevant, while recall@k measures what share of all relevant items appeared in the top k.",
          "Offline metrics are proxies; validate changes with A/B tests and guardrail metrics such as satisfaction, click-through, and retention."
        ],
        "exercise": {
          "question": "Which metric measures how many of the top-k recommended items are relevant?",
          "codeSnippet": "score = ___@k(recommended, relevant, k)  # relevant items / shown items",
          "correctAnswer": "precision",
          "hint": "It focuses on the quality of the items shown, not coverage of all relevant items."
        }
      }
    ]
  }
]);

export const ARTIFICIAL_INTELLIGENCE_CHAPTERS = createChapters([
  {
    id: "ai-intro",
    title: "Artificial Intelligence Introduction",
    section: "AI Tutorial",
    summary: "Explore the goals of AI and how search helps agents make decisions.",
    sections: [
      {
        heading: "What is artificial intelligence?",
        description: [
          "Artificial intelligence is the study of building systems that perceive, reason, learn, and act.",
          "Modern AI includes search, planning, machine learning, natural language processing, robotics, and computer vision.",
        ],
        code: `def is_goal(state):\n    return state == "goal"\n\nprint(is_goal("goal"))`,
        output: "True",
        exercise: {
          question: "Which AI area studies how agents choose actions to reach a goal?",
          codeSnippet: "___ and planning",
          correctAnswer: "Search",
          hint: "It explores possible states.",
        },
      },
      {
        heading: "Search with BFS",
        description: [
          "Breadth-first search explores states level by level. It finds the shortest path when every action has the same cost.",
          "A queue stores frontier states. A visited set prevents repeating work and infinite loops.",
        ],
        code: `from collections import deque\n\ndef bfs(graph, start, goal):\n    queue = deque([start])\n    seen = {start}\n    while queue:\n        node = queue.popleft()\n        if node == goal:\n            return True\n        for neighbor in graph[node]:\n            if neighbor not in seen:\n                seen.add(neighbor)\n                queue.append(neighbor)\n    return False\n\nprint(bfs({"A": ["B"], "B": ["C"], "C": []}, "A", "C"))`,
        output: "True",
        exercise: {
          question: "Which data structure does breadth-first search use?",
          codeSnippet: "BFS uses a ___.",
          correctAnswer: "queue",
          hint: "First in, first out.",
        },
      },
    ],
  },
  {
    id: "ai-advanced",
    title: "AI Neural Networks and Ethics",
    section: "AI Advanced Topics",
    summary: "See how neurons combine inputs and why responsible AI matters.",
    sections: [
      {
        heading: "Neural networks",
        description: [
          "A neural network stacks layers of small units. Each unit multiplies inputs by weights, adds a bias, and applies an activation function.",
          "Training adjusts weights to reduce a loss function. Deep learning uses many layers to learn complex representations.",
        ],
        code: `import math\n\ndef sigmoid(x):\n    return 1 / (1 + math.exp(-x))\n\ninputs = [0.5, 0.8]\nweights = [0.4, -0.2]\nbias = 0.1\noutput = sigmoid(sum(i * w for i, w in zip(inputs, weights)) + bias)\nprint(round(output, 3))`,
        output: "0.559",
        exercise: {
          question: "Which function introduces non-linearity in a neural network?",
          codeSnippet: "The ___ function transforms the weighted sum.",
          correctAnswer: "activation",
          hint: "It activates the neuron.",
        },
      },
      {
        heading: "Responsible AI",
        description: [
          "AI systems can amplify bias, leak private data, or make mistakes with real consequences.",
          "Responsible AI includes clear goals, diverse data, human review, privacy protection, transparency, and monitoring after deployment.",
        ],
        code: `risks = ["bias", "privacy", "misuse"]\nfor risk in risks:\n    print("Review:", risk)`,
        output: "Review: bias\nReview: privacy\nReview: misuse",
        exercise: {
          question: "What should remain in the loop for high-impact AI decisions?",
          codeSnippet: "Keep a ___ in the loop.",
          correctAnswer: "human",
          hint: "People should review consequential outcomes.",
        },
      },
    ],
  },
  {
  "id": "ai-search-planning",
  "title": "AI Search & Planning",
  "section": "Artificial Intelligence Tutorial",
  "summary": "Represent problem states as a graph and choose search or planning strategies that find valid paths to a goal.",
  "sections": [
    {
      "heading": "Breadth-first search and heuristic search",
      "description": [
        "A search problem is defined by an initial state, a set of actions, a transition model, and a goal test.",
        "Breadth-first search explores states level by level and finds the shortest path in unweighted graphs, but it can use a lot of memory.",
        "A* search ranks frontier states with f(n) = g(n) + h(n), where h is an admissible heuristic that estimates the remaining cost."
      ],
      "code": "from collections import deque\n\ndef bfs(start, goal, neighbors):\n    queue = deque([[start]])\n    seen = {start}\n    while queue:\n        path = queue.popleft()\n        node = path[-1]\n        if node == goal:\n            return path\n        for nxt in neighbors[node]:\n            if nxt not in seen:\n                seen.add(nxt)\n                queue.append(path + [nxt])\n    return None\n\nprint(bfs(\"A\", \"D\", {\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [], \"D\": []}))",
      "output": "['A', 'B', 'D']",
      "notes": [
        "Track visited states to avoid revisiting the same state in cyclic graphs.",
        "Dijkstra's algorithm adds path costs to BFS-style frontier management for weighted graphs."
      ],
      "exercise": {
        "question": "Which three-letter search explores states level by level in an unweighted graph?",
        "codeSnippet": "queue = deque([start])  # ___ explores level by level",
        "correctAnswer": "BFS",
        "hint": "It abbreviates breadth-first search."
      }
    }
  ]
},
  {
    "id": "ai-reinforcement-learning",
    "title": "AI Reinforcement Learning Basics",
    "section": "Artificial Intelligence Tutorial",
    "summary": "Teach agents through rewards, actions, states, and exploration in reinforcement learning.",
    "sections": [
      {
        "heading": "Learning from rewards instead of labels",
        "description": [
          "In reinforcement learning an agent observes a state, chooses an action, and receives a reward that evaluates the outcome.",
          "The agent updates its value estimates so actions that lead to higher long-term rewards become more likely.",
          "Exploration tries new actions while exploitation uses the best-known action, often balanced with an epsilon-greedy rule."
        ],
        "code": "import random\n\nq = {(0, 0): 0.0, (0, 1): 0.0}  # (state, action) -> value\nalpha = 0.1\ngamma = 0.9\n\nstate, action = (0, 0), random.choice([0, 1])\nreward, next_state, next_action = 1.0, (1, 0), 0\nold_value = q[(state, action)]\nq[(state, action)] = old_value + alpha * (\n    reward + gamma * q[(next_state, next_action)] - old_value\n)\nprint(round(q[(state, action)], 2))",
        "output": "0.1",
        "notes": [
          "The discount factor gamma controls how strongly future rewards matter compared with immediate rewards.",
          "Q-learning is off-policy: it updates toward the best estimated next action while still exploring during training."
        ],
        "exercise": {
          "question": "Which parameter sets how often an epsilon-greedy agent explores random actions?",
          "codeSnippet": "if random.random() < ___:\n    action = random.choice(actions)",
          "correctAnswer": "epsilon",
          "hint": "It is the Greek letter named in the strategy."
        }
      }
    ]
  },
  {
    "id": "ai-computer-vision",
    "title": "AI Computer Vision Basics",
    "section": "AI Tutorial",
    "summary": "Understand how computer vision systems classify images, detect objects, and evaluate visual models responsibly.",
    "sections": [
      {
        "heading": "From pixels to features",
        "description": [
          "A digital image is a grid of pixels, usually represented as a height x width x channels tensor with values scaled for a model.",
          "Convolutional layers slide small filters across an image to detect local patterns such as edges, corners, and textures while sharing weights.",
          "Pooling or strided convolutions reduce spatial resolution so deeper layers capture larger, more abstract structures."
        ],
        "code": "import numpy as np\n\n# A tiny 4x4 grayscale image (values 0-255)\nimage = np.array([\n    [0, 0, 255, 255],\n    [0, 0, 255, 255],\n    [255, 255, 0, 0],\n    [255, 255, 0, 0],\n], dtype=np.float32)\n\n# Normalize pixels to 0..1 and add batch + channel dimensions\nbatch = (image / 255.0)[None, :, :, None]\n\n# 2x2 edge detector kernel\nkernel = np.array([\n    [1, -1],\n    [1, -1],\n], dtype=np.float32)\n\nfeature_map = np.zeros((3, 3), dtype=np.float32)\nfor row in range(3):\n    for col in range(3):\n        patch = batch[0, row:row + 2, col:col + 2, 0]\n        feature_map[row, col] = float((patch * kernel).sum())\n\nprint(batch.shape)\nprint(np.round(feature_map, 2).tolist())",
        "output": "(1, 4, 4, 1)\n[[0.0, -2.0, 0.0], [0.0, 0.0, 0.0], [0.0, 2.0, 0.0]]",
        "notes": [
          "Convolution shares one filter across every position, which is far more parameter-efficient than connecting every pixel to every neuron.",
          "Visualize normalized activations and sample predictions to catch preprocessing mistakes such as wrong channel order or scaling."
        ],
        "exercise": {
          "question": "What operation combines a small filter with each local patch of an image?",
          "codeSnippet": "activation = (patch * kernel).___()",
          "correctAnswer": "sum",
          "hint": "It adds the element-wise products together."
        }
      },
      {
        "heading": "Detection, evaluation, and responsible use",
        "description": [
          "Image classification predicts one label for a whole image, while object detection predicts labels plus bounding boxes and can classify many objects per image.",
          "Evaluate with precision, recall, and intersection over union (IoU), and inspect per-class performance instead of relying on overall accuracy alone.",
          "Datasets can encode bias and privacy risks, so document data sources, obtain consent where needed, test across groups, and keep a human review path for high-impact decisions."
        ],
        "code": "def iou(box_a, box_b):\n    # Boxes are (x1, y1, x2, y2)\n    x1 = max(box_a[0], box_b[0])\n    y1 = max(box_a[1], box_b[1])\n    x2 = min(box_a[2], box_b[2])\n    y2 = min(box_a[3], box_b[3])\n    intersection = max(0, x2 - x1) * max(0, y2 - y1)\n    area_a = (box_a[2] - box_a[0]) * (box_a[3] - box_a[1])\n    area_b = (box_b[2] - box_b[0]) * (box_b[3] - box_b[1])\n    union = area_a + area_b - intersection\n    return intersection / union if union else 0.0\n\npredicted = (10, 10, 50, 50)\nactual = (20, 20, 60, 60)\nprint(round(iou(predicted, actual), 3))",
        "output": "0.391",
        "notes": [
          "A detection is usually counted as correct only when its predicted class matches and IoU with the ground-truth box exceeds a chosen threshold.",
          "Report confidence thresholds and class-level metrics so readers understand the tradeoff between missed detections and false alarms."
        ],
        "exercise": {
          "question": "What metric measures the overlap between a predicted box and a ground-truth box?",
          "codeSnippet": "score = intersection / ___  # overlap ratio",
          "correctAnswer": "union",
          "hint": "It is the denominator in the Intersection over ___ metric."
        }
      }
    ]
  }
]);
