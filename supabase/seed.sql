-- Initial published roles for Phase 2 Supabase setup.

insert into public.jobs (
  id,
  title,
  department,
  location,
  type,
  short_description,
  full_description,
  responsibilities,
  requirements,
  benefits,
  status
) values
(
  'investment-analyst',
  'Investment Analyst',
  'Investments',
  'Dubai, UAE',
  'Full-time',
  'Support market research, opportunity screening, financial modelling, and portfolio reporting across strategic investments.',
  'Clan Investment is looking for an Investment Analyst to help evaluate new opportunities, strengthen investment materials, and support active portfolio oversight. This role suits someone who enjoys rigorous analysis, precise communication, and work that directly informs senior decision-making.',
  array[
    'Build and maintain financial models, valuation materials, and investment memos.',
    'Research sectors, competitors, market trends, and transaction benchmarks.',
    'Support due diligence workstreams with internal teams and external advisors.',
    'Prepare portfolio performance updates and board-ready reporting materials.'
  ],
  array[
    '2+ years of experience in investment banking, private equity, corporate finance, or strategy.',
    'Strong financial modelling, research, and written communication skills.',
    'Comfort working with ambiguity, confidential information, and senior stakeholders.',
    'Bachelor''s degree in finance, economics, business, engineering, or a related field.'
  ],
  array[
    'Direct exposure to investment leadership and strategic decisions.',
    'Competitive compensation and private health coverage.',
    'Professional development support for finance and investment credentials.'
  ],
  'published'
),
(
  'portfolio-operations-manager',
  'Portfolio Operations Manager',
  'Portfolio Operations',
  'Dubai, UAE',
  'Full-time',
  'Partner with portfolio companies to improve operating rhythms, reporting, governance, and execution quality.',
  'The Portfolio Operations Manager will work across Clan Investment''s portfolio to improve operating cadence, decision visibility, and execution discipline. This role is ideal for an operator who can move between strategy, process, data, and people with calm authority.',
  array[
    'Design practical operating rhythms for portfolio leadership teams.',
    'Improve KPI reporting, governance packs, and management dashboards.',
    'Coordinate cross-functional initiatives from diagnosis through execution.',
    'Identify operational risks and help teams create clear remediation plans.'
  ],
  array[
    '5+ years of experience in operations, consulting, transformation, or portfolio support.',
    'Strong project leadership and stakeholder management skills.',
    'Ability to turn messy business problems into clear operating plans.',
    'Experience with executive reporting, performance metrics, and governance routines.'
  ],
  array[
    'High-ownership role across a growing investment platform.',
    'Access to senior operators, founders, and investment professionals.',
    'Modern tools, focused workflows, and a practical pace of work.'
  ],
  'published'
),
(
  'finance-controller',
  'Finance Controller',
  'Finance',
  'Dubai, UAE',
  'Full-time',
  'Lead accounting operations, financial controls, budgeting, and board-ready reporting for a growing investment platform.',
  'Clan Investment is hiring a Finance Controller to own financial discipline across accounting, controls, planning, and reporting. The right candidate brings accuracy, discretion, and the ability to build reliable systems for a business with long-term ambitions.',
  array[
    'Oversee accounting operations, month-end close, reconciliations, and controls.',
    'Prepare budgets, forecasts, cash flow reporting, and management accounts.',
    'Coordinate audit, tax, compliance, and advisor relationships.',
    'Improve finance processes, documentation, and reporting quality.'
  ],
  array[
    '6+ years of accounting, controllership, audit, or finance operations experience.',
    'Professional qualification such as CPA, ACCA, CA, or equivalent preferred.',
    'Strong command of IFRS, internal controls, and management reporting.',
    'Excellent attention to detail and comfort handling confidential financial data.'
  ],
  array[
    'Opportunity to shape finance infrastructure from an early stage.',
    'Competitive compensation, health coverage, and annual leave.',
    'A focused, senior environment with direct business impact.'
  ],
  'published'
)
on conflict (id) do update set
  title = excluded.title,
  department = excluded.department,
  location = excluded.location,
  type = excluded.type,
  short_description = excluded.short_description,
  full_description = excluded.full_description,
  responsibilities = excluded.responsibilities,
  requirements = excluded.requirements,
  benefits = excluded.benefits,
  status = excluded.status,
  updated_at = now();
