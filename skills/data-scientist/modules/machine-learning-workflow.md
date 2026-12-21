Use this module to frame, build, evaluate and explain machine learning models.

## Framing
What exactly is predicted, for whom, when, and what action follows. Choose the metric from the cost of errors (precision vs recall, MAE vs RMSE). Define a simple baseline (majority class, last value, linear model).

## Building
1. Split data properly: train / validation / test; time-based splits for time series; group splits when the same person appears many times.
2. Avoid leakage: no information from the future or from the target in features; fit preprocessing inside a pipeline.
3. Features: handle missing values, encode categories, scale when needed, create meaningful features from domain knowledge.
4. Models: start simple (logistic/linear, tree-based like gradient boosting), tune with cross-validation, keep track of experiments.

## Evaluating
Metric on the untouched test set, confusion matrix, error analysis by segment, calibration for probabilities, fairness checks when people are affected.

## Explaining and deploying
Feature importance or SHAP with caveats, simple examples for non-experts. In production: version data and models, monitor input drift and performance, plan retraining.
