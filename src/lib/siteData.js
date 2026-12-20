// Content for the USDN site. USDN is pre-launch: figures describe the target
// reserve model and launch plan, not live issuance.

export const brand = {
  company: "NIS Tech",
  coin: "USDN",
  ticker: "USDN",
  stage: "Pre-launch",
  target: "Q2 2027",
};

export const statusFacts = [
  { label: "Stage", value: "Pre-launch" },
  { label: "Target launch", value: "Q2 2027" },
  { label: "Backing", value: "1:1 cash & T-bills" },
  { label: "Attestation", value: "Monthly, from day one" },
];

export const pillars = [
  {
    n: "01",
    title: "Fully reserved, by policy",
    body: "Every USDN in circulation will be matched one-to-one by cash, overnight repo and short-dated U.S. Treasury bills held in segregated accounts. No lending, no rehypothecation, no leverage — written into the reserve policy before a single token is minted.",
  },
  {
    n: "02",
    title: "Redeemable at par",
    body: "Verified customers will mint and redeem directly with NIS Tech around the clock. Redemptions settle in USD to a named bank account, with no lock-ups and no minimum holding period.",
  },
  {
    n: "03",
    title: "Native on seven chains",
    body: "USDN is built to be issued natively — not bridged — on Ethereum, Tron, Solana, Avalanche, Polygon, Arbitrum and Base, so settlement happens where your counterparties already are.",
  },
  {
    n: "04",
    title: "Attested every month",
    body: "An independent accounting firm will attest to the composition of the reserve basket monthly. Reports, custody confirmations and the full asset list are published in full, starting with the first month of issuance.",
  },
];

export const targetReserves = [
  {
    name: "U.S. Treasury bills",
    detail: "Maturity 0–90 days, held with a qualified U.S. custodian",
    share: 47.6,
  },
  {
    name: "Cash & cash equivalents",
    detail: "Demand deposits at systemically important banks",
    share: 42.1,
  },
  {
    name: "Overnight reverse repo",
    detail: "Collateralised by U.S. government obligations",
    share: 10.3,
  },
];

export const attestationCommitments = [
  {
    k: "Cadence",
    v: "Monthly",
    d: "Attestation published within ten business days of each month end, without exception.",
  },
  {
    k: "Scope",
    v: "Full basket",
    d: "Total reserves, composition by asset class, custodian and maturity, measured against circulating supply.",
  },
  {
    k: "Provider",
    v: "Independent",
    d: "A recognised accounting firm with no commercial relationship to NIS Tech beyond the engagement.",
  },
  {
    k: "Access",
    v: "Public",
    d: "Every report downloadable from this site, free and unredacted, alongside the reserve policy it tests.",
  },
];

export const chains = [
  { name: "Ethereum", token: "ERC-20", when: "Launch" },
  { name: "Tron", token: "TRC-20", when: "Launch" },
  { name: "Solana", token: "SPL", when: "Launch" },
  { name: "Base", token: "OP Stack", when: "Launch" },
  { name: "Avalanche", token: "C-Chain", when: "Follow-on" },
  { name: "Polygon", token: "PoS", when: "Follow-on" },
  { name: "Arbitrum", token: "One", when: "Follow-on" },
];

export const specs = [
  { k: "Ticker", v: "USDN" },
  { k: "Issuer", v: "NIS Tech Ltd." },
  { k: "Peg", v: "1 USDN = 1 USD" },
  { k: "Target reserve ratio", v: "100% minimum" },
  { k: "Standard", v: "ERC-20 · TRC-20 · SPL" },
  { k: "Decimals", v: "6" },
  { k: "Mint fee", v: "0.00%" },
  { k: "Redemption fee", v: "0.10% (min. $1,000)" },
];

export const milestones = [
  {
    period: "Sep 2026",
    title: "Reserve policy published",
    body: "The full reserve, custody and redemption policy is written and published ahead of launch — the rules are fixed before the token exists.",
    state: "done",
  },
  {
    period: "Oct 2026",
    title: "Custody and banking partners selected",
    body: "Segregated custody and demand-deposit accounts arranged with qualified U.S. institutions for the reserve basket.",
    state: "done",
  },
  {
    period: "Nov 2026",
    title: "Attestation firm engaged",
    body: "An independent accounting firm is engaged to attest the reserve basket monthly, beginning with the first month of issuance.",
    state: "done",
  },
  {
    period: "Q1 2027",
    title: "Design partner onboarding",
    body: "A limited group of exchanges, market makers and payment providers integrates USDN against the production contracts.",
    state: "active",
  },
  {
    period: "Q1 2027",
    title: "Contract audit and mainnet deployment",
    body: "Independent smart-contract audits completed and issuance contracts deployed on the four launch networks.",
    state: "next",
  },
  {
    period: "Q2 2027",
    title: "Public launch",
    body: "USDN opens to verified institutional customers, with the first monthly attestation following within thirty days.",
    state: "next",
  },
];

export const updates = [
  {
    date: "12 Dec 2026",
    tag: "Policy",
    title: "The USDN reserve policy is now public",
    body: "Four pages, no exceptions clauses: what may sit in the reserve basket, who holds it, how it is valued and how it is attested. Published before launch so counterparties can review it first.",
  },
  {
    date: "28 Nov 2026",
    tag: "Operations",
    title: "Attestation firm engaged for monthly reporting",
    body: "NIS Tech has appointed an independent accounting firm to attest the reserve basket every month, starting with the first month of issuance.",
  },
  {
    date: "04 Nov 2026",
    tag: "Network",
    title: "Base added to the launch network set",
    body: "USDN will go live natively on Ethereum, Tron, Solana and Base, with Avalanche, Polygon and Arbitrum following after launch.",
  },
  {
    date: "19 Oct 2026",
    tag: "Access",
    title: "Design partner programme opens",
    body: "A limited number of exchanges, market makers and payment providers are invited to integrate USDN ahead of general availability.",
  },
];

export const faqs = [
  {
    q: "Is USDN available today?",
    a: "Not yet. USDN is pre-launch, targeting Q2 2027. Verified institutions can apply now for design-partner access, which includes the production contracts and direct settlement with NIS Tech ahead of general availability.",
  },
  {
    q: "What will USDN be backed by?",
    a: "Cash and cash equivalents, overnight reverse repo collateralised by U.S. government obligations, and short-dated U.S. Treasury bills with maturities of ninety days or less. The allocation is fixed by the published reserve policy and attested monthly.",
  },
  {
    q: "How is the peg maintained?",
    a: "Reserves are held one-to-one in segregated accounts. NIS Tech does not lend, stake or rehypothecate reserve assets, and every mint is funded by an incoming dollar before issuance. Monthly attestation confirms the basket against circulating supply.",
  },
  {
    q: "Who will be able to mint and redeem directly?",
    a: "Verified institutional and corporate customers. Onboarding requires entity documentation, beneficial-ownership disclosure and source-of-funds review. Retail holders will acquire USDN on supported exchanges and through supported wallets.",
  },
  {
    q: "Which blockchains will support USDN?",
    a: "Ethereum (ERC-20), Tron (TRC-20), Solana (SPL) and Base at launch, with Avalanche, Polygon and Arbitrum to follow. Every deployment is native; USDN is never bridged between chains by the issuer.",
  },
  {
    q: "What happens if I send USDN to the wrong address?",
    a: "Transfers on public blockchains are final and irreversible. NIS Tech cannot reverse or recover tokens sent to an address it does not control. Always verify the destination network and address before sending.",
  },
  {
    q: "Will USDN be available to U.S. persons?",
    a: "USDN is not intended to be offered to U.S. persons or to residents of sanctioned jurisdictions. Availability will depend on your jurisdiction and on completing the issuer's verification requirements.",
  },
];

export const ecosystem = {
  exchanges: ["Kraken", "OKX", "Bybit", "Bitfinex", "Gate.io", "Bitstamp", "Crypto.com", "KuCoin"],
  defi: ["Aave", "Curve", "Uniswap", "Compound", "Pendle", "Morpho", "Balancer", "Sky"],
  payments: ["Stripe", "Checkout.com", "Fireblocks", "Copper", "Zodia Custody", "Anchorage"],
};

export const useCases = [
  {
    title: "Trading & settlement",
    body: "A dollar leg that never gaps. USDN is designed as the quote and collateral asset on spot, perpetual and options venues across every supported chain.",
  },
  {
    title: "Treasury & cash management",
    body: "Corporate treasuries hold USDN for same-day settlement with counterparties while the reserve basket earns the short rate, passed back to holders monthly.",
  },
  {
    title: "Payments & remittance",
    body: "Merchants accept USDN and settle to local currency through NIS Tech's payment partners, with finality measured in seconds rather than days.",
  },
  {
    title: "DeFi collateral",
    body: "Lending markets and structured products integrate USDN as a stable unit of account — attested monthly and redeemable directly with the issuer.",
  },
];

export const principles = [
  {
    title: "Rules before tokens",
    body: "The reserve, custody and redemption policy was published before launch. We would rather be judged against a written standard than a press release.",
  },
  {
    title: "Boring on purpose",
    body: "No yield farming on reserves, no exotic collateral, no proprietary token to bootstrap the peg. A dollar stablecoin should be the least interesting asset on your balance sheet.",
  },
  {
    title: "Built for counterparties",
    body: "NIS Tech is an issuer, not a trading desk. Our job is to make minting, moving and redeeming a dollar as predictable as a wire transfer — and as documented.",
  },
];