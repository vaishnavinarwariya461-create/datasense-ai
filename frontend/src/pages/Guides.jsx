import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, BookOpen, ArrowLeft, Clock, Tag } from 'lucide-react';

const GUIDES = [
  {
    id: 'eda-guide',
    category: 'Fundamentals',
    readTime: '5 min read',
    title: 'Complete Guide to Exploratory Data Analysis (EDA) for Business Datasets',
    summary:
      'Learn how professional data analysts audit schema types, detect skewed distributions, compute Pearson correlations, and uncover actionable patterns before building predictive models.',
    sections: [
      {
        heading: '1. Understand Schema & Cardinality First',
        body: 'Every reliable analysis starts with profiling column types: continuous numerical metrics (revenue, cost, duration), categorical dimensions (region, segment, payment method), and temporal timestamps. High-cardinality text columns such as order IDs should be separated from groupable categories so summary charts stay readable and statistically meaningful.',
      },
      {
        heading: '2. Measure Data Completeness & Uniqueness',
        body: 'Missing values and duplicate rows silently distort averages, totals, and regression slopes. Computing a weighted Data Health Score across Completeness (35%), Uniqueness (25%), Consistency (20%), and Validity (20%) tells you immediately whether a CSV export is safe for executive decision-making or requires cleanup first.',
      },
      {
        heading: '3. Identify Correlations & Driver Variables',
        body: 'By evaluating pairwise correlations across numeric variables, analysts spot which operational levers actually move KPIs. For example, examining whether marketing spend or average order discount drives net margin prevents teams from optimizing vanity metrics.',
      },
    ],
  },
  {
    id: 'data-cleaning',
    category: 'Data Hygiene',
    readTime: '6 min read',
    title: 'How to Clean Dirty CSV & Excel Files: Missing Values, Duplicates & Date Formats',
    summary:
      'A practical checklist for fixing the six most common spreadsheet quality issues—from mixed date formats and trailing whitespace to extreme statistical outliers.',
    sections: [
      {
        heading: 'Median vs. Mode Imputation',
        body: 'When numerical columns contain missing cells, median imputation is generally safer than mean imputation because extreme values do not pull the replacement upward. For categorical labels such as city or department, mode imputation (filling with the most frequent valid category) or labeling as "Unknown" preserves sample size without inventing false categories.',
      },
      {
        heading: 'Normalizing Dates & Whitespace',
        body: 'Exports from ERP and CRM tools frequently mix DD/MM/YYYY and MM-DD-YYYY formats or leave hidden trailing spaces like "Mumbai " vs "Mumbai". Converting timestamps to ISO 8601 (YYYY-MM-DD) and trimming string whitespace ensures pivot tables and time-series charts group records accurately.',
      },
      {
        heading: 'Handling Outliers with 3.5σ & IQR Rules',
        body: 'Not every spike is an error, but data entry typos (such as an extra zero in an invoice amount) skew variance. Flagging values beyond 3.5 standard deviations or 1.5x the Interquartile Range (IQR) lets analysts inspect or winsorize extreme records cleanly.',
      },
    ],
  },
  {
    id: 'chart-selection',
    category: 'Visualization',
    readTime: '5 min read',
    title: 'Choosing the Right Chart Type: Bar, Line, Scatter, Radar & Treemap Explained',
    summary:
      'Picking the wrong visual hides insights. Use this decision framework to match business questions with the clearest statistical chart.',
    sections: [
      {
        heading: 'Comparisons & Rankings → Bar or Horizontal Bar',
        body: 'Use vertical or horizontal bar charts when comparing discrete categories such as revenue by product line, regional loan volume, or departmental headcount. Sort bars in descending order to make top performers immediately obvious.',
      },
      {
        heading: 'Trends Over Time → Line & Area Charts',
        body: 'Whenever your horizontal axis represents sequential dates, weeks, or quarters, line and stacked area charts highlight seasonality, growth inflection points, and sudden drops far better than discrete bars.',
      },
      {
        heading: 'Relationships & Multi-Metric Profiles → Scatter & Radar',
        body: 'Scatter plots expose relationships, clusters, and anomalies between two numeric variables (such as ad spend vs. conversions), while radar charts compare multi-dimensional performance across 4 to 8 normalized KPIs simultaneously.',
      },
    ],
  },
  {
    id: 'whatif-modeling',
    category: 'Strategy & Finance',
    readTime: '4 min read',
    title: 'Using What-If Sensitivity Analysis to Forecast Revenue, Margin & Churn Impact',
    summary:
      'How business leaders test pricing changes, acquisition cost shifts, and retention improvements before committing capital.',
    sections: [
      {
        heading: 'Why Single-Point Forecasts Fail',
        body: 'Static spreadsheets assume one fixed future. Sensitivity modeling lets you adjust key levers independently—such as increasing unit price by +10%, lowering customer churn by -5%, or cutting logistics cost by -8%—to observe net profit elasticity under realistic best-case and stress-case conditions.',
      },
      {
        heading: 'Compounding Retention vs. Acquisition',
        body: 'In subscription, SaaS, and lending portfolios, small improvements in retention or default reduction often compound faster over 12 months than aggressive top-of-funnel spending. Testing both levers side by side reveals the highest-ROI operational priority.',
      },
    ],
  },
  {
    id: 'pivot-tables',
    category: 'Reporting',
    readTime: '4 min read',
    title: 'Mastering Pivot Tables & Cross-Tabulations for Executive Reporting',
    summary:
      'Turn tens of thousands of raw transaction rows into concise multi-dimensional summaries grouped by region, category, and time period.',
    sections: [
      {
        heading: 'Rows, Columns, Values & Aggregations',
        body: 'A pivot table summarizes granular records by mapping one dimension to rows (e.g., Region), an optional second dimension to columns (e.g., Product Category), and applying an aggregation function such as Sum, Mean, Median, Count, or Min/Max on numeric metrics.',
      },
      {
        heading: 'Comparing Datasets Side-by-Side',
        body: 'When auditing Q1 vs. Q2 performance or comparing pre-cleaning vs. post-cleaning exports, pairing pivot summaries with automated schema diffs prevents silent metric drift across reporting cycles.',
      },
    ],
  },
];

export default function Guides() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Fundamentals', 'Data Hygiene', 'Visualization', 'Strategy & Finance', 'Reporting'];

  const filtered =
    selectedCategory === 'All'
      ? GUIDES
      : GUIDES.filter((g) => g.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-200 selection:bg-purple-500 selection:text-white">
      <header className="border-b border-white/10 bg-[#0d0d16]/80 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 text-white font-black text-lg">
            <BrainCircuit className="w-6 h-6 text-purple-400" />
            <span>DataSense AI</span>
          </Link>
          <div className="flex items-center gap-5 text-xs font-semibold text-slate-300">
            <Link to="/about" className="hover:text-cyan-400 transition-colors">About</Link>
            <Link to="/privacy-policy" className="hover:text-cyan-400 transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-cyan-400 transition-colors">Terms</Link>
            <Link to="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
            <Link to="/dashboard" className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white">
              Open Studio
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        <div>
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 mb-4">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <BookOpen className="w-7 h-7 text-cyan-400" />
            <h1 className="text-3xl sm:text-4xl font-black text-white">
              Data Analytics Academy & Guides
            </h1>
          </div>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            Practical, in-depth playbooks written for analysts, students, and founders to master exploratory data analysis, automated data cleaning, visualization best practices, and financial sensitivity modeling.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white'
                  : 'bg-white/[0.04] border border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles */}
        <div className="space-y-8">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300 font-semibold border border-purple-500/20">
                  <Tag className="w-3 h-3" /> {article.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <Clock className="w-3 h-3" /> {article.readTime}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-white">{article.title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{article.summary}</p>

              <div className="space-y-4 pt-3 border-t border-white/10">
                {article.sections.map((sec, idx) => (
                  <div key={idx}>
                    <h3 className="text-sm font-bold text-cyan-300 mb-1">{sec.heading}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{sec.body}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/40 to-cyan-950/30 border border-purple-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white">Ready to apply these techniques?</h3>
            <p className="text-xs text-slate-300">
              Upload your CSV or Excel dataset in DataSense AI Studio and run automated EDA in one click.
            </p>
          </div>
          <Link
            to="/analysis"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-xs font-bold hover:opacity-95 transition-opacity"
          >
            Launch Analyzer →
          </Link>
        </div>
      </main>
    </div>
  );
}
