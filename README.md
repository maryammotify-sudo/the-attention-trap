# THE ATTENTION TRAP

A social media data project exploring the question:

> What makes online content capture people's attention?

**Live website:** https://maryammotify-sudo.github.io/the-attention-trap/

## Project overview

The project analyses a dataset of **12,000 social media post records** and **28 columns**. The main measurement investigated is `engagement_rate`.

The work was carried out in Google Colab using Python and data-analysis libraries.

## Research findings

The highest median engagement categories in the dataset were:

- **Platform:** Facebook
- **Emotion label:** Sad
- **Topic:** Product
- **Day:** Tuesday

The measured correlations with engagement rate were:

| Interaction | Correlation |
| --- | ---: |
| Likes | 0.079048 |
| Shares | 0.039080 |
| Comments | 0.012532 |

These are very weak positive correlations. Correlation does not prove causation, and the findings should not automatically be generalised beyond this dataset.

## Visualisations

The website presents seven original charts stored in `images/`:

1. Platform engagement
2. Emotion engagement
3. Engagement over time
4. Likes vs shares
5. Sentiment distribution
6. Engagement by day
7. Correlation heatmap

The original chart files are retained in the repository.

## Method

1. Load and explore the CSV data with Pandas.
2. Check missing information, duplicates and data types.
3. Group and compare engagement across categories.
4. Visualise patterns with Matplotlib and Seaborn.
5. Interpret the results while keeping correlation and causation distinct.

## Tools

- Python
- Google Colab
- Pandas
- Matplotlib
- Seaborn
- HTML, CSS and JavaScript
- GitHub Pages

## Website features

- Responsive layout with the original dark, minimal visual direction.
- Dataset overview and research findings.
- Seven chart visualisations with category filters.
- Click-to-enlarge chart viewer.
- Animated dataset counters.
- Keyboard-accessible chart controls and reduced-motion support.

## Scope and limitations

This project describes patterns in the dataset. It does not establish why a particular post receives engagement, and it does not claim that any platform, emotion, topic or day causes higher engagement.
