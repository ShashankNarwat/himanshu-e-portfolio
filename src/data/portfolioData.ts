export interface SkillItem {
  name: string;
  levelLabel: string;
  evidence: string;
  barWidth: number; // visual scale grounded in verified usage depth (applied project vs coursework)
}

export interface RfTrial {
  id: string;
  trees: number;
  depth: string;
  minLeaf: number;
  trainR2: string;
  cvR2: string;
  cvLogR2: string;
  cvMae: string;
  status: string;
  note: string;
  isSelected?: boolean;
}

export interface ProjectStep {
  stepNumber: string;
  title: string;
  simpleSummary: string;
  keyTakeaway: string;
  codeTitle: string;
  code: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: string;
  achievement: string;
  image: string;
}

export interface JourneyMilestone {
  stage: string;
  location: string;
  title: string;
  detail: string;
}

export interface AchievementItem {
  title: string;
  source: string;
  description: string;
  iconName: "trophy" | "code" | "presentation" | "heart";
}

export const PROFILE = {
  name: "Himanshu Narwat",
  shortName: "Himanshu",
  initials: "HN",
  headline: "Hi, I'm Himanshu Narwat.",
  subtitle: "Student | Aspiring Developer | Technology Enthusiast",
  location: "Faridabad, India",
  university: "Manav Rachna University, Faridabad",
  degree: "B.Tech in Computer Science & Engineering",
  semester: "Semester 3 (2026)",
  school: "SRS International School",
  linkedin: "https://www.linkedin.com/in/himanshu-narwat-772680381/",
  photo: "/images/himanshu-profile.jpg",
  heroIntro:
    "I am an undergraduate Computer Science and Engineering student at Manav Rachna University, Faridabad. I enjoy turning messy real-world datasets into understandable machine learning models and building solutions during campus tech expos and national hackathons.",
  aboutLeftNote:
    "Focused on learning core computer science fundamentals step by step — from Python data workflows and decision-tree models to Java object-oriented programming and database systems.",
  aboutParagraphs: [
    "My academic foundation began at SRS International School and continued into a Bachelor of Technology in Computer Science and Engineering at Manav Rachna University, Faridabad.",
    "During my coursework and team projects, I found myself drawn to practical machine learning — especially understanding why a model makes a particular prediction instead of treating it like a black box.",
    "Outside regular classes, I actively participate in technical events such as CREOVATE 2K25 Project Expo and the 36-hour HACKMoR 2026 hackathon, alongside 11 days of community volunteering in Faridabad.",
  ],
};

export const EDUCATION = {
  university: {
    institution: "Manav Rachna University",
    location: "Faridabad, India",
    program: "Bachelor of Technology in Computer Science and Engineering",
    status: "Semester 3 (Dec 2026)",
    coursework: [
      "Machine Learning",
      "Artificial Intelligence",
      "Database Management Systems",
      "OOPS Using Java",
      "Discrete Maths",
      "Quantitative Aptitude & Logical Reasoning",
    ],
  },
  school: {
    institution: "SRS International School",
    milestones: [
      { label: "Class 10", score: "80%" },
      { label: "Class 12", score: "75%" },
    ],
  },
};

export const SKILLS: SkillItem[] = [
  {
    name: "Python (NumPy, Pandas, Matplotlib)",
    levelLabel: "Applied in ML Project",
    evidence: "Used end-to-end in 03_Himanshu_Random_Forest.ipynb",
    barWidth: 88,
  },
  {
    name: "Random Forest & Decision Trees (Scikit-Learn)",
    levelLabel: "Primary Project Model",
    evidence: "Built & tuned 8 manual CV trials + OOB validation",
    barWidth: 90,
  },
  {
    name: "Model Validation & Overfitting Analysis",
    levelLabel: "Applied in ML Project",
    evidence: "5-Fold CV, train-vs-CV diagnostics, log1p/expm1 metrics",
    barWidth: 84,
  },
  {
    name: "Java (Object-Oriented Programming)",
    levelLabel: "Core Coursework",
    evidence: "OOPS Using Java — B.Tech CSE Semester 3",
    barWidth: 74,
  },
  {
    name: "Database Management Systems (DBMS)",
    levelLabel: "Core Coursework",
    evidence: "Database Management Systems — B.Tech CSE Semester 3",
    barWidth: 72,
  },
  {
    name: "Artificial Intelligence Foundations",
    levelLabel: "Core Coursework",
    evidence: "Artificial Intelligence — B.Tech CSE Semester 3",
    barWidth: 70,
  },
  {
    name: "Hackathon & Project Expo Collaboration",
    levelLabel: "Event Experience",
    evidence: "HACKMoR 2026 (36 hrs) & CREOVATE 2K25 Project Expo",
    barWidth: 78,
  },
];

export const HIMANSHU_ML_METRICS = [
  { label: "Clean Dataset", value: "6,926 Cars", note: "From 8,128 raw CarDekho listings" },
  { label: "Engineered Features", value: "36 Features", note: "9 numeric/ratios + one-hot tags" },
  { label: "My Best Test R² (RF)", value: "0.9244", note: "Rank #1 on INR scale (N = 1,386)" },
  { label: "My Best Test MAE", value: "Rs 72,207", note: "Rs 66,774 MAE under Rs 20L" },
];

export interface HimanshuPhaseStep {
  stepNumber: string;
  phaseLabel: string;
  title: string;
  plainEnglish: string;
  whyItMatters: string;
  verifiedOutput: string;
  codeTitle: string;
  code: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export const HIMANSHU_FULL_STEPS: HimanshuPhaseStep[] = [
  {
    stepNumber: "Step 1",
    phaseLabel: "Setup & Target Scaling",
    title: "Loading the Clean Splits & Switching Price to Log Space",
    plainEnglish:
      "I started by loading the clean training file (5,540 cars) and hold-out test file (1,386 cars) with 36 vehicle features. Used car prices in India range from Rs 29,999 up to Rs 1,00,00,000, so a few ultra-luxury cars can pull predictions off track. To keep predictions fair for everyday hatchbacks and sedans, I trained my models on np.log1p(selling_price) and converted predictions back to Rupees using np.expm1(). I also locked a 5-Fold Cross-Validation splitter (random_state=42) so every experiment was judged fairly.",
    whyItMatters:
      "Log-scaling makes a 10% error on a Rs 3 Lakh car count just as carefully as a 10% error on a Rs 30 Lakh SUV.",
    verifiedOutput: "Train shape: (5540, 36) | Test shape: (1386, 36) | 5-Fold CV shuffle=True, random_state=42",
    codeTitle: "03_Himanshu_Random_Forest.ipynb · Cell 1 (Data & Log Setup)",
    code: `import numpy as np
import pandas as pd
from sklearn.model_selection import KFold

train_df = pd.read_csv('data/train_clean.csv')
test_df = pd.read_csv('data/test_clean.csv')

X_train = train_df.drop(columns=['selling_price'])
y_train = train_df['selling_price'].values
X_test = test_df.drop(columns=['selling_price'])
y_test = test_df['selling_price'].values

# Model in log1p space so luxury outliers do not distort everyday cars
y_train_log = np.log1p(y_train)
y_test_log = np.log1p(y_test)

kf = KFold(n_splits=5, shuffle=True, random_state=42)`,
  },
  {
    stepNumber: "Step 2",
    phaseLabel: "Overfitting Proof",
    title: "Proving Why One Unrestricted Decision Tree Fails (Memorization)",
    plainEnglish:
      "Before building a Random Forest, I wrote a reusable 5-fold validation function called eval_cv_tree() to test a single Decision Tree. With no depth limit (max_depth=None), the single tree memorized almost every training car (Train R² = 0.9994), yet its 5-fold validation accuracy fell to 0.7928. Adding simple pruning limits (max_depth=8, min_samples_leaf=5) stopped the memorization and immediately raised 5-fold CV R² to 0.8413 while cutting CV error (RMSE) from Rs 2,34,969 down to Rs 2,06,257.",
    whyItMatters:
      "This experiment proved visually and numerically that tree depth must be controlled so the model learns general car-pricing patterns instead of memorizing individual rows.",
    verifiedOutput:
      "Unpruned DT: Train R² = 0.9994, CV R² = 0.7928, CV MAE = Rs 1,05,073  |  Pruned DT (depth=8, leaf=5): Train R² = 0.9175, CV R² = 0.8413, CV MAE = Rs 98,187",
    codeTitle: "03_Himanshu_Random_Forest.ipynb · Cell 3 (5-Fold CV Helper & Pruning Check)",
    code: `from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error

def eval_cv_tree(estimator, X, y_raw):
    train_r2, cv_r2, cv_rmse, cv_mae = [], [], [], []
    y_log = np.log1p(y_raw)
    for tr_idx, va_idx in kf.split(X):
        X_tr, X_va = X.iloc[tr_idx], X.iloc[va_idx]
        estimator.fit(X_tr, y_log[tr_idx])
        p_tr_inr = np.expm1(estimator.predict(X_tr))
        p_va_inr = np.expm1(estimator.predict(X_va))
        train_r2.append(r2_score(y_raw[tr_idx], p_tr_inr))
        cv_r2.append(r2_score(y_raw[va_idx], p_va_inr))
        cv_rmse.append(np.sqrt(mean_squared_error(y_raw[va_idx], p_va_inr)))
        cv_mae.append(mean_absolute_error(y_raw[va_idx], p_va_inr))
    return round(float(np.mean(train_r2)), 4), round(float(np.mean(cv_r2)), 4)

dt_unpruned = eval_cv_tree(DecisionTreeRegressor(random_state=42), X_train, y_train)
dt_pruned = eval_cv_tree(DecisionTreeRegressor(max_depth=8, min_samples_leaf=5, random_state=42), X_train, y_train)`,
  },
  {
    stepNumber: "Step 3",
    phaseLabel: "Explainable Rules",
    title: "Visualizing a Human-Readable Depth-3 Pricing Rule Tree",
    plainEnglish:
      "To make the model easy to explain to non-technical buyers, I trained a shallow 3-level Decision Tree (max_depth=3, min_samples_leaf=30) directly in INR Lakhs. Looking at the diagram, the tree immediately splits the entire used-car market by engine power first (max_power <= 167.64 bhp) and then by vehicle age (car_age <= 7.5 years on standard cars, or car_age <= 4.5 years on high-power cars). Newer high-power cars average Rs 48.08 Lakhs, while older low-power cars average Rs 2.23 Lakhs.",
    whyItMatters:
      "Anyone can read this 3-level flowchart in seconds and understand the exact logic behind used-car pricing.",
    verifiedOutput:
      "Root split: max_power <= 167.64 bhp (5,540 cars, mean Rs 5.21L) → branches down to 8 clear leaf groups (Rs 2.23L to Rs 48.08L)",
    codeTitle: "03_Himanshu_Random_Forest.ipynb · Cell 3 (Depth-3 Rule Tree)",
    code: `from sklearn.tree import plot_tree
import matplotlib.pyplot as plt

# Train a shallow 3-level rule tree in INR Lakhs for easy visual explanation
dt_rule = DecisionTreeRegressor(max_depth=3, min_samples_leaf=30, random_state=42)
dt_rule.fit(X_train, y_train / 1e5)

fig, ax = plt.subplots(figsize=(13, 5.2), dpi=300)
plot_tree(
    dt_rule,
    feature_names=list(X_train.columns),
    filled=True,
    rounded=True,
    precision=2,
    fontsize=8,
    ax=ax
)
ax.set_title('Depth-3 Decision Tree Rules (Resale Price in INR Lakhs)')
plt.savefig('figures/himanshu_rule_tree.png', dpi=300)`,
    image: "/images/project/himanshu_rule_tree.png",
    imageAlt: "Depth-3 Decision Tree Rules showing max_power and car_age splits",
    imageCaption:
      "My Depth-3 Rule Tree: first splits on max_power <= 167.64 bhp, then car_age, creating 8 easy-to-read price tiers.",
  },
  {
    stepNumber: "Step 4",
    phaseLabel: "8 Manual Trials & OOB",
    title: "Tuning 8 Random Forest Experiments (RF_01–RF_08) & OOB Validation",
    plainEnglish:
      "Instead of trusting a single pruned tree, I combined hundreds of diverse trees into a Random Forest so random errors cancel out. I ran 8 manual 5-fold cross-validation experiments (RF_01 to RF_08), changing the number of trees (10 to 300), maximum tree depth (8, 14, 16, 18, or None), and minimum samples per leaf (1, 2, or 5). I also measured Out-of-Bag (OOB) validation from 25 to 300 trees — the score climbed steadily and leveled off right at 200 trees (OOB R² ≈ 0.9145), confirming RF_05 (200 trees, max_depth=14, min_samples_leaf=2) as the cleanest balance of accuracy and speed.",
    whyItMatters:
      "Out-of-Bag testing checks each tree on the ~37% of training cars it never saw during bootstrap sampling, giving free extra confirmation beyond 5-fold CV.",
    verifiedOutput:
      "Selected RF_05: n_estimators=200, max_depth=14, min_samples_leaf=2 | Train R² = 0.9577, CV R² = 0.8768, CV Log R² = 0.9107, OOB R² plateau ≈ 0.9145",
    codeTitle: "03_Himanshu_Random_Forest.ipynb · Cell 5 (8 Manual Trials & OOB Curve)",
    code: `from sklearn.ensemble import RandomForestRegressor

configs = [
    ('RF_01', 10,  None, 1, 'Overfitting'),
    ('RF_02', 100, None, 1, 'Compare'),
    ('RF_03', 100, 8,    5, 'Underfit'),
    ('RF_04', 100, 14,   2, 'Strong'),
    ('RF_05', 200, 14,   2, 'Best Balance'),   # <-- Selected model
    ('RF_06', 200, 18,   2, 'Compare'),
    ('RF_07', 200, 14,   5, 'Compare'),
    ('RF_08', 300, 16,   2, 'Compare'),
]

# Free Out-of-Bag (OOB) validation across forest sizes (25 to 300 trees)
oob_sizes = [25, 50, 75, 100, 150, 200, 300]
oob_scores = []
for nt in oob_sizes:
    rf_oob = RandomForestRegressor(
        n_estimators=nt, max_depth=14, min_samples_leaf=2,
        oob_score=True, random_state=42, n_jobs=-1
    )
    rf_oob.fit(X_train, y_train_log)
    oob_scores.append(rf_oob.oob_score_)`,
    image: "/images/project/himanshu_trials_oob.png",
    imageAlt: "Himanshu 8 Random Forest CV trials and Out-of-Bag convergence curve",
    imageCaption:
      "Left: 5-Fold CV R² across RF_01–RF_08 (RF_05 highlighted). Right: Out-of-Bag Log R² flattens smoothly at 200 trees.",
  },
  {
    stepNumber: "Step 5",
    phaseLabel: "Final Test & Price Drivers",
    title: "Evaluating on 1,386 Unseen Cars & Ranking the Top 10 Price Drivers",
    plainEnglish:
      "Once RF_05 was locked, I trained it on all 5,540 training cars and evaluated it once on the untouched 1,386 hold-out test cars. My model achieved Test R² = 0.9244 (Rank #1 on INR scale across the entire team), Test Log R² = 0.9054, RMSE = Rs 1,28,776, and MAE = Rs 72,207. Extracting feature_importances_ revealed that car_age (50.7%) and max_power (33.2%) drive 83.9% of all pricing splits, followed by engine CC (4.6%) and fuel mileage (1.8%).",
    whyItMatters:
      "On everyday cars under Rs 20 Lakhs (98.8% of the Indian used-car market), my Random Forest estimates prices within Rs 66,774 on average.",
    verifiedOutput:
      "Hold-Out Test (N=1,386): Test R² = 0.9244 | Log R² = 0.9054 | RMSE = Rs 1,28,776 | MAE = Rs 72,207",
    codeTitle: "03_Himanshu_Random_Forest.ipynb · Cell 5 (Final Fit, Metrics & Feature Drivers)",
    code: `best_rf = RandomForestRegressor(
    n_estimators=200, max_depth=14, min_samples_leaf=2,
    random_state=42, n_jobs=-1
)
best_rf.fit(X_train, y_train_log)

p_tr_inr = np.expm1(best_rf.predict(X_train))
p_te_inr = np.expm1(best_rf.predict(X_test))

print("Test R2:", round(r2_score(y_test, p_te_inr), 4))       # 0.9244
print("Test Log R2:", round(r2_score(y_test_log, best_rf.predict(X_test)), 4)) # 0.9054
print("Test RMSE:", round(np.sqrt(mean_squared_error(y_test, p_te_inr)), 0))   # 128776
print("Test MAE:", round(mean_absolute_error(y_test, p_te_inr), 0))            # 72207

imp_s = pd.Series(best_rf.feature_importances_, index=X_train.columns)
top10 = imp_s.sort_values(ascending=True).tail(10)`,
    image: "/images/project/himanshu_feature_importance.png",
    imageAlt: "Top 10 price drivers in Himanshu Random Forest model",
    imageCaption:
      "Top 10 impurity-based price drivers in RF_05: car_age (0.507) and max_power (0.332) dominate resale valuation.",
  },
];

export const HIMANSHU_STEPS: ProjectStep[] = [
  {
    stepNumber: "Step 01",
    title: "Stopping a Single Tree from Memorizing Cars",
    simpleSummary:
      "First, I tested one unrestricted Decision Tree on 5,540 training cars. It memorized almost every car (Train R² = 0.9994), but its 5-fold cross-validation score dropped to 0.7928. Adding simple depth and leaf rules (max_depth=8, min_samples_leaf=5) fixed the memorization and lifted CV R² to 0.8413. I also drew a simple Depth-3 rule tree to see the main price split points clearly.",
    keyTakeaway: "Unpruned CV R²: 0.7928  →  Pruned CV R²: 0.8413",
    codeTitle: "03_Himanshu_Random_Forest.ipynb · Cell 3 (Short Extract)",
    code: `dt_unpruned = eval_cv_tree(DecisionTreeRegressor(random_state=42), X_train, y_train)
dt_pruned = eval_cv_tree(
    DecisionTreeRegressor(max_depth=8, min_samples_leaf=5, random_state=42),
    X_train, y_train
)

# Easy-to-read Depth-3 rule tree (in INR Lakhs)
dt_rule = DecisionTreeRegressor(max_depth=3, min_samples_leaf=30, random_state=42)
dt_rule.fit(X_train, y_train / 1e5)
plot_tree(dt_rule, feature_names=list(X_train.columns), filled=True, rounded=True)`,
    image: "/images/project/himanshu_rule_tree.png",
    imageAlt: "Depth-3 Decision Tree Rules showing max_power and car_age splits",
    imageCaption:
      "My Depth-3 Decision Tree rule map: horsepower (max_power <= 167.64 bhp) and vehicle age (car_age) split budget cars from luxury trims.",
  },
  {
    stepNumber: "Step 02",
    title: "Testing 8 Forest Experiments (RF_01–RF_08) & OOB Check",
    simpleSummary:
      "Next, I moved from one tree to a Random Forest that averages many trees together. I ran 8 manual 5-fold cross-validation trials (RF_01 to RF_08), testing forest sizes from 10 to 300 trees and depths from 8 to 18. I also tracked Out-of-Bag (OOB) validation from 25 to 300 trees — the score leveled off cleanly around 200 trees (OOB R² ≈ 0.9145), so I chose RF_05 (200 trees, max_depth=14, min_samples_leaf=2).",
    keyTakeaway: "Selected RF_05: 200 trees, depth=14, leaf=2 (CV R² = 0.8768, Log R² = 0.9107)",
    codeTitle: "03_Himanshu_Random_Forest.ipynb · Cell 5 (RF_05 & OOB Loop)",
    code: `# Selected configuration (RF_05) from 8 manual 5-fold CV trials
best_rf = RandomForestRegressor(
    n_estimators=200, max_depth=14, min_samples_leaf=2,
    random_state=42, n_jobs=-1
)

# Out-of-Bag (OOB) check across 25..300 trees
for nt in [25, 50, 75, 100, 150, 200, 300]:
    rf_oob = RandomForestRegressor(
        n_estimators=nt, max_depth=14, min_samples_leaf=2,
        oob_score=True, random_state=42, n_jobs=-1
    )
    rf_oob.fit(X_train, y_train_log)
    oob_scores.append(rf_oob.oob_score_)`,
    image: "/images/project/himanshu_trials_oob.png",
    imageAlt: "Himanshu 8 Random Forest CV trials and Out-of-Bag convergence curve",
    imageCaption:
      "Left: All 8 manual Random Forest trials (RF_05 highlighted). Right: Out-of-Bag Log R² flattens smoothly at 200 trees.",
  },
  {
    stepNumber: "Step 03",
    title: "Checking Top Price Drivers & Predicting Unseen Cars",
    simpleSummary:
      "Finally, I trained the winning RF_05 model on the full 5,540-car training set in log1p(price) space, converted predictions back to Indian Rupees with np.expm1(), and checked which car features mattered most. Car age (50.7%) and max power (33.2%) explained over 83% of the model's splits, followed by engine size (4.6%) and mileage (1.8%). On the untouched 1,386 test cars, my model achieved 0.9244 Test R².",
    keyTakeaway: "Top drivers: car_age (50.7%) + max_power (33.2%) = 83.9% split importance",
    codeTitle: "03_Himanshu_Random_Forest.ipynb · Cell 5 (Final Fit & Importance)",
    code: `best_rf.fit(X_train, y_train_log)
pred_test_inr = np.expm1(best_rf.predict(X_test))

print("Test R2:", round(r2_score(y_test, pred_test_inr), 4))
print("Test MAE:", round(mean_absolute_error(y_test, pred_test_inr), 0))

top10 = pd.Series(best_rf.feature_importances_, index=X_train.columns)
top10 = top10.sort_values(ascending=True).tail(10)`,
    image: "/images/project/himanshu_feature_importance.png",
    imageAlt: "Top 10 price drivers in Himanshu Random Forest model",
    imageCaption:
      "Impurity feature importance from RF_05: car_age (0.507) and max_power (0.332) lead resale pricing.",
  },
];

export const RF_TRIALS: RfTrial[] = [
  { id: "RF_01", trees: 10, depth: "None", minLeaf: 1, trainR2: "0.9708", cvR2: "0.8798", cvLogR2: "0.9029", cvMae: "Rs 83,741", status: "Overfitting", note: "10 unpruned trees keep high variance" },
  { id: "RF_02", trees: 100, depth: "None", minLeaf: 1, trainR2: "0.9766", cvR2: "0.8829", cvLogR2: "0.9092", cvMae: "Rs 80,829", status: "Compare", note: "100 trees reduce variance, unlimited depth" },
  { id: "RF_03", trees: 100, depth: "8", minLeaf: 5, trainR2: "0.9062", cvR2: "0.8559", cvLogR2: "0.8984", cvMae: "Rs 90,156", status: "Underfit", note: "Too shallow for multi-segment car prices" },
  { id: "RF_04", trees: 100, depth: "14", minLeaf: 2, trainR2: "0.9566", cvR2: "0.8787", cvLogR2: "0.9104", cvMae: "Rs 81,198", status: "Strong", note: "Balanced depth=14 and leaf=2" },
  { id: "RF_05", trees: 200, depth: "14", minLeaf: 2, trainR2: "0.9577", cvR2: "0.8768", cvLogR2: "0.9107", cvMae: "Rs 81,045", status: "Best Balance", note: "Selected: 200 trees keep variance low with clean generalization", isSelected: true },
  { id: "RF_06", trees: 200, depth: "18", minLeaf: 2, trainR2: "0.9592", cvR2: "0.8773", cvLogR2: "0.9105", cvMae: "Rs 81,019", status: "Compare", note: "Depth 18 gives nearly identical CV score" },
  { id: "RF_07", trees: 200, depth: "14", minLeaf: 5, trainR2: "0.9189", cvR2: "0.8623", cvLogR2: "0.9084", cvMae: "Rs 84,177", status: "Compare", note: "Larger leaves slightly smooth out high-end cars" },
  { id: "RF_08", trees: 300, depth: "16", minLeaf: 2, trainR2: "0.9585", cvR2: "0.8777", cvLogR2: "0.9109", cvMae: "Rs 80,921", status: "Compare", note: "Very small gain beyond 200 trees" },
];

export const SHARED_FIGURES = [
  {
    src: "/images/project/eda_price_dist.png",
    title: "Shared EDA: Price Skew & Log Transform",
    caption: "Shared preprocessing step: converting skewed selling_price (median Rs 4.00L) with log1p().",
  },
  {
    src: "/images/project/eda_segments.png",
    title: "Shared EDA: Age Depreciation & Segments",
    caption: "Median resale drops steadily with car_age; Automatic & Diesel vehicles hold higher medians.",
  },
  {
    src: "/images/project/team_metric_comparison.png",
    title: "Team Benchmark: Test R² & RMSE Comparison",
    caption: "Comparison across all 3 individual models on 1,386 hold-out test cars (Random Forest leads INR R² at 0.9244).",
  },
  {
    src: "/images/project/team_actual_vs_pred.png",
    title: "Team Benchmark: Actual vs. Predicted Parity",
    caption: "Hold-out parity plots across Himesh (Ridge), Shashank (KNN), and Himanshu (Random Forest).",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "hackmor-2026",
    title: "36-Hour National Level Hackathon — HACKMoR 2026",
    organization: "Manav Rachna University, Faridabad",
    date: "19th–20th February 2026",
    category: "Hackathon",
    achievement: "Completed a 36-hour national-level coding and problem-solving hackathon.",
    image: "/images/certificates/hackmor-2026.jpg",
  },
  {
    id: "creovate-2k25",
    title: "Project Expo — CREOVATE 2K25 (Annual Tech Fest)",
    organization: "Dept. of ECE, Manav Rachna University",
    date: "6th–7th November 2025",
    category: "Technical Expo",
    achievement: "Showcased programming and problem-solving work during the annual tech fest.",
    image: "/images/certificates/creovate-2k25.jpg",
  },
  {
    id: "aditya-birla",
    title: "Certificate of Participation — 'My First Paycheque'",
    organization: "Aditya Birla Capital Mutual Funds",
    date: "11-Sep-2026",
    category: "Investor Education",
    achievement: "Participated in the investor education and financial awareness session.",
    image: "/images/certificates/aditya-birla-workshop.jpg",
  },
  {
    id: "loria-volunteer",
    title: "Certificate of Appreciation — 11 Days Volunteer",
    organization: "Loria Pragatisheel Research & Development Foundation",
    date: "11 Days Service",
    category: "Community Volunteering",
    achievement: "Recognized for 11 days of volunteer participation in Faridabad.",
    image: "/images/certificates/loria-volunteer.jpg",
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    stage: "Foundation",
    location: "SRS International School",
    title: "School Education (Class 10 & Class 12)",
    detail: "Completed Class 10 with 80% and Class 12 with 75%, building discipline for engineering studies.",
  },
  {
    stage: "University",
    location: "Faridabad, India · MRU",
    title: "B.Tech in Computer Science & Engineering",
    detail: "Studying core computer science subjects including Machine Learning, AI, DBMS, Discrete Maths, and OOPS Using Java.",
  },
  {
    stage: "Nov 6–7, 2025",
    location: "Manav Rachna University",
    title: "CREOVATE 2K25 Project Expo",
    detail: "Presented technical project work at the ECE Department's Annual Tech Fest.",
  },
  {
    stage: "Feb 19–20, 2026",
    location: "Manav Rachna University",
    title: "HACKMoR 2026 (36-Hour National Hackathon)",
    detail: "Collaborated through an intensive 36-hour national-level hackathon focused on building working solutions under time limits.",
  },
  {
    stage: "Sep 11, 2026",
    location: "Investor Awareness Session",
    title: "'My First Paycheque' — Aditya Birla Capital",
    detail: "Completed an investor education session focused on early financial literacy.",
  },
  {
    stage: "Community",
    location: "N.I.T. Faridabad",
    title: "11-Day Volunteer Service",
    detail: "Volunteered with Loria Pragatisheel Research and Development Foundation supporting local community initiatives.",
  },
  {
    stage: "ML Project",
    location: "CSH217C Bake-Off",
    title: "Random Forest Used Car Price Model",
    detail: "Engineered and tuned the highest-accuracy INR resale predictor (Test R² = 0.9244) in the 3-member team project.",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Top INR-Scale Predictor (Test R² = 0.9244)",
    source: "CSH217C Machine Learning Project",
    description:
      "My tuned Random Forest model ranked #1 on the 1,386-car hold-out benchmark with an average error (MAE) of Rs 72,207 overall and Rs 66,774 under Rs 20 Lakhs.",
    iconName: "trophy",
  },
  {
    title: "36-Hour National Hackathon Finisher",
    source: "HACKMoR 2026 · Feb 2026",
    description:
      "Completed the 36-hour National Level Hackathon hosted by Manav Rachna University, Faridabad.",
    iconName: "code",
  },
  {
    title: "Tech Fest Project Expo Participant",
    source: "CREOVATE 2K25 · Nov 2025",
    description:
      "Demonstrated programming and problem-solving work at Manav Rachna University's Annual Tech Fest.",
    iconName: "presentation",
  },
  {
    title: "11-Day Community Volunteer",
    source: "Loria Pragatisheel R&D Foundation",
    description:
      "Awarded a Certificate of Appreciation for 11 days of active volunteering in Faridabad.",
    iconName: "heart",
  },
];

export interface FeatureImportanceItem {
  feature: string;
  label: string;
  share: number;
  meaning: string;
}

export const RF_FEATURE_IMPORTANCES: FeatureImportanceItem[] = [
  {
    feature: "car_age",
    label: "car_age (2021 − Year)",
    share: 50.7,
    meaning: "Strongest driver — depreciation accelerates as a car gets older.",
  },
  {
    feature: "max_power",
    label: "max_power (bhp)",
    share: 33.2,
    meaning: "Separates entry hatchbacks from performance sedans and SUVs.",
  },
  {
    feature: "engine",
    label: "engine (CC)",
    share: 4.6,
    meaning: "Captures engine displacement class alongside horsepower.",
  },
  {
    feature: "mileage",
    label: "mileage (kmpl)",
    share: 1.8,
    meaning: "Reflects daily fuel economy valued by budget buyers.",
  },
  {
    feature: "power_per_cc",
    label: "power_per_cc",
    share: 1.5,
    meaning: "Engineered ratio distinguishing tuned/turbo trims.",
  },
  {
    feature: "km_driven",
    label: "km_driven",
    share: 1.3,
    meaning: "Total odometer distance driven by prior owners.",
  },
  {
    feature: "brand_grp_Tata",
    label: "brand_grp_Tata",
    share: 1.2,
    meaning: "Brand-level market demand adjustment.",
  },
  {
    feature: "km_per_year",
    label: "km_per_year",
    share: 1.1,
    meaning: "Engineered annual usage intensity (km_driven / car_age).",
  },
  {
    feature: "cc_per_seat",
    label: "cc_per_seat",
    share: 1.1,
    meaning: "Engineered ratio distinguishing compact 5-seaters from heavier MPVs.",
  },
  {
    feature: "seats",
    label: "seats",
    share: 0.6,
    meaning: "Cabin seating capacity (e.g., 5-seater vs 7-seater).",
  },
];

export interface PreprocessingStep {
  step: string;
  metric: string;
  detail: string;
}

export const PREPROCESSING_STEPS: PreprocessingStep[] = [
  { step: "Raw dataset loaded", metric: "8,128 × 12", detail: "Initial Car details v3.csv from Kaggle (CarDekho)" },
  { step: "Exact duplicates removed", metric: "1,202 dropped", detail: "6,926 unique vehicle listings retained (14.8% duplicates cleaned)" },
  { step: "Unit string parsing", metric: "mileage, engine, max_power", detail: "Extracted numeric values from strings like '23.4 kmpl', '1248 CC', '74 bhp'" },
  { step: "Zero-sentinel anomalies fixed", metric: "mileage=15, max_power=3", detail: "Replaced impossible 0.0 readings with NaN before imputation" },
  { step: "Leakage-free 80/20 split", metric: "5,540 / 1,386", detail: "Split BEFORE median imputation and rare-brand grouping (random_state=42)" },
  { step: "Train-only cleaning & ratios", metric: "36 Features", detail: "Train medians filled nulls; >=25 count brands kept; added km_per_year, power_per_cc, cc_per_seat" },
];

export const SHARED_PREPROCESSING_CODE = `# Shared Leakage-Free Pipeline (00_Team_EDA_and_Preprocessing.ipynb)
X_train_r, X_test_r, y_train, y_test = train_test_split(
    X_raw, y_raw, test_size=0.20, random_state=42
)

# 1. Brand grouping fit STRICTLY on training set (>= 25 listings kept)
brand_counts = X_train_r['brand'].value_counts()
keep_brands = set(brand_counts[brand_counts >= 25].index)

# 2. Numeric medians fit STRICTLY on training rows
train_medians = X_train_r[num_cols].median()
X_train_r[num_cols] = X_train_r[num_cols].fillna(train_medians)
X_test_r[num_cols]  = X_test_r[num_cols].fillna(train_medians)

# 3. Domain engineered ratios (zero leakage)
for frame in (X_train_r, X_test_r):
    frame['km_per_year']  = frame['km_driven'] / frame['car_age']
    frame['power_per_cc'] = (frame['max_power'] * 1000.0) / frame['engine']
    frame['cc_per_seat']  = frame['engine'] / frame['seats']`;

export interface LeaderboardRow {
  rank: number;
  model: string;
  member: string;
  roleType: "My Individual Model" | "Shared Team Blend" | "Teammate Model";
  params: string;
  trainR2: string;
  cvR2: string;
  testR2: string;
  testLogR2: string;
  testRmse: string;
  testMae: string;
  highlight?: boolean;
}

export const TEAM_LEADERBOARD: LeaderboardRow[] = [
  {
    rank: 1,
    model: "Random Forest Regressor (200 trees, depth=14)",
    member: "Himanshu",
    roleType: "My Individual Model",
    params: "n_estimators=200, max_depth=14, min_samples_leaf=2",
    trainR2: "0.9601",
    cvR2: "0.8768",
    testR2: "0.9244",
    testLogR2: "0.9054",
    testRmse: "Rs 1,28,776",
    testMae: "Rs 72,207",
    highlight: true,
  },
  {
    rank: 2,
    model: "Team Log-Average Ensemble (All 3)",
    member: "Team",
    roleType: "Shared Team Blend",
    params: "Equal average of Ridge + KNN + RF (log1p space)",
    trainR2: "—",
    cvR2: "—",
    testR2: "0.8948",
    testLogR2: "0.9130",
    testRmse: "Rs 1,51,893",
    testMae: "Rs 74,232",
  },
  {
    rank: 3,
    model: "Ridge Regression (alpha=10, log1p)",
    member: "Himesh Sharma",
    roleType: "Teammate Model",
    params: "alpha=10.0, StandardScaler, log1p(target)",
    trainR2: "0.8998",
    cvR2: "0.8928",
    testR2: "0.8816",
    testLogR2: "0.8731",
    testRmse: "Rs 1,61,159",
    testMae: "Rs 87,096",
  },
  {
    rank: 4,
    model: "KNN Regressor (k=5, p=1, distance)",
    member: "Shashank",
    roleType: "Teammate Model",
    params: "n_neighbors=5, p=1, weights=distance, StandardScaler",
    trainR2: "0.9992",
    cvR2: "0.8087",
    testR2: "0.7644",
    testLogR2: "0.8812",
    testRmse: "Rs 2,27,296",
    testMae: "Rs 92,358",
  },
];

export const SEGMENT_ERROR_ROWS = [
  {
    segment: "Budget & Mid-Market (< Rs 20 Lakhs)",
    share: "1,370 cars (98.8% of test split)",
    rfMae: "Rs 66,774",
    ridgeMae: "Rs 81,106",
    knnMae: "Rs 79,441",
    takeaway: "Reliable for instant automated resale quotes across everyday vehicles.",
  },
  {
    segment: "Luxury Segment (>= Rs 20 Lakhs)",
    share: "16 cars (1.2% of test split)",
    rfMae: "Rs 5,37,371",
    ridgeMae: "Rs 5,99,997",
    knnMae: "Rs 11,98,327",
    takeaway: "Sparse luxury examples mean high-value cars should escalate to human appraisal.",
  },
];

export interface ProjectDownloadItem {
  title: string;
  description: string;
  formatSize: string;
  href: string;
  filename: string;
  badge: string;
}

export const PROJECT_DOWNLOADS: ProjectDownloadItem[] = [
  {
    title: "03_Himanshu_Random_Forest.ipynb",
    description:
      "My complete Colab-ready notebook: unpruned vs. pruned Decision Tree ablation, Depth-3 rule plot, 8 manual RF trials (RF_01–RF_08), OOB curve, and feature importances.",
    formatSize: "IPYNB · 976 KB",
    href: "/downloads/03_Himanshu_Random_Forest.ipynb",
    filename: "03_Himanshu_Random_Forest.ipynb",
    badge: "My Notebook",
  },
  {
    title: "Poster_Used_Car_A3.pdf",
    description:
      "Print-ready ISO A3 visual summary covering the data pipeline, Random Forest rules, model comparison, and key insights.",
    formatSize: "PDF · 708 KB",
    href: "/downloads/Poster_Used_Car_A3.pdf",
    filename: "Poster_Used_Car_A3.pdf",
    badge: "A3 Poster",
  },
  {
    title: "Project_Report.docx",
    description:
      "Complete 12-page CSH217C academic report with methodology, all 24 team trials, segment error analysis, and individual member contributions.",
    formatSize: "DOCX · 2.55 MB",
    href: "/downloads/Project_Report.docx",
    filename: "Project_Report.docx",
    badge: "Full Report",
  },
  {
    title: "Bakeoff_Used_Car_Prediction.xlsx",
    description:
      "3-sheet Excel workbook covering the Preprocessing Pipeline, Manual Tuning Log (all 24 trials), and Final Hold-Out Leaderboard.",
    formatSize: "XLSX · 15 KB",
    href: "/downloads/Bakeoff_Used_Car_Prediction.xlsx",
    filename: "Bakeoff_Used_Car_Prediction.xlsx",
    badge: "Excel Log",
  },
  {
    title: "himanshu_trials.csv",
    description:
      "Raw CSV results exported directly from my 8 manual 5-fold cross-validation Random Forest runs (RF_01 to RF_08).",
    formatSize: "CSV · 1.1 KB",
    href: "/downloads/himanshu_trials.csv",
    filename: "himanshu_trials.csv",
    badge: "My Trials CSV",
  },
  {
    title: "final_leaderboard.csv",
    description:
      "Consolidated hold-out test leaderboard across Random Forest, Team Log-Average Ensemble, Ridge Regression, and KNN.",
    formatSize: "CSV · 0.6 KB",
    href: "/downloads/final_leaderboard.csv",
    filename: "final_leaderboard.csv",
    badge: "Leaderboard CSV",
  },
];

