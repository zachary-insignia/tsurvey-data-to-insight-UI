import './DemographicInsight.css';

function ChartPlaceholder({ title, count }: { title: string; count: number }) {
  const colors = ['#5b9bd5', '#ed7d31', '#a5a5a5', '#ffc000', '#4472c4', '#70ad47', '#c41e56', '#7030a0'];
  const barHeights = [85, 60, 45, 70, 55, 40, 75, 50];

  return (
    <div className="chart-placeholder">
      <div className="chart-placeholder__title">{title}</div>
      <div className="chart-placeholder__bars">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="chart-placeholder__bar-group">
            <div
              className="chart-placeholder__bar"
              style={{
                height: `${barHeights[i % barHeights.length]}%`,
                backgroundColor: colors[i % colors.length],
              }}
            />
            <span className="chart-placeholder__label">Cat {i + 1}</span>
          </div>
        ))}
      </div>
      <div className="chart-placeholder__caption">
        Majority (X of Y) aged Z with overall age range A-B
      </div>
    </div>
  );
}

interface InsightSectionProps {
  sectionTitle: string;
  chartCount?: number;
  chartTitles?: string[];
  keyFinding: string;
  result: string;
  interpretation: string;
  actionableInsights: string[];
}

function InsightSection({
  sectionTitle,
  chartCount = 3,
  chartTitles = ['Distribution Chart 1', 'Distribution Chart 2', 'Distribution Chart 3'],
  keyFinding,
  result,
  interpretation,
  actionableInsights,
}: InsightSectionProps) {
  return (
    <div className="insight-section">
      <h3 className="insight-section__title">{sectionTitle}</h3>
      <div className="insight-section__charts">
        {chartTitles.slice(0, chartCount).map((title, i) => (
          <ChartPlaceholder key={i} title={title} count={5 + (i % 3)} />
        ))}
      </div>

      <div className="insight-section__details">
        <div className="insight-detail">
          <h4 className="insight-detail__label">Key Finding</h4>
          <p className="insight-detail__text">{keyFinding}</p>
        </div>
        <div className="insight-detail">
          <h4 className="insight-detail__label insight-detail__label--result">Result</h4>
          <p className="insight-detail__text">{result}</p>
        </div>
        <div className="insight-detail">
          <h4 className="insight-detail__label insight-detail__label--interpretation">Interpretation</h4>
          <p className="insight-detail__text">{interpretation}</p>
        </div>
        <div className="insight-detail">
          <h4 className="insight-detail__label insight-detail__label--actionable">Actionable Insights</h4>
          <ul className="insight-detail__list">
            {actionableInsights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function DemographicInsight() {
  return (
    <div className="demographic-insight">
      <InsightSection
        sectionTitle="Demographic Analysis"
        chartTitles={['Age Distribution', 'Gender Distribution', 'Education Level']}
        keyFinding="Young adults aged 18-30, with a slight female majority, tend to prefer popular genres like pop and EDM, while higher education correlates with interest in classical and jazz music."
        result="The respondent profile is dominated by young adults (majority 18-31), balanced gender slightly skewed female (52%), and predominantly higher education (bachelor's and postgraduate degrees making up 67%). Music preferences span pop, rock, jazz, and classical genres with considerable genre mixing among younger and more educated segments."
        interpretation="Demographic dominance of youth and women aligns with popularity of pop and EDM concerts, whereas higher education relates to niche genres like classical and jazz, matching observed attendance patterns."
        actionableInsights={[
          'Focus pop/EDM concert marketing on 18-30 youth segment',
          'Promote classical and jazz concerts to highly educated groups',
          'Use blended genres to attract a broader audience',
          'Target marketing strategies towards slightly larger female audiences',
        ]}
      />

      <InsightSection
        sectionTitle="Behavioral Analysis"
        chartTitles={['Concert Frequency', 'Ticket Purchase Method', 'Spending Habits', 'Group Size']}
        chartCount={4}
        keyFinding="Young adults aged 18-30, with a slight female majority, tend to prefer popular genres like pop and EDM, while higher education correlates with interest in classical and jazz music."
        result="The respondent profile is dominated by young adults (majority 18-31), balanced gender slightly skewed female (52%), and predominantly higher education (bachelor's and postgraduate degrees making up 67%). Music preferences span pop, rock, jazz, and classical genres with considerable genre mixing among younger and more educated segments."
        interpretation="Demographic dominance of youth and women aligns with popularity of pop and EDM concerts, whereas higher education relates to niche genres like classical and jazz, matching observed attendance patterns."
        actionableInsights={[
          'Focus pop/EDM concert marketing on 18-30 youth segment',
          'Promote classical and jazz concerts to highly educated groups',
          'Use blended genres to attract a broader audience',
          'Target marketing strategies towards slightly larger female audiences',
        ]}
      />
    </div>
  );
}
