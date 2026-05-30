/**
 * Founder Arena AI - Intelligence Core Module (Upgraded Version)
 * Houses Heuristics Engine, Question Simulators, and Gemini API Connector.
 */

const AIEngine = {
    /**
     * Main entry point to evaluate a pitch.
     * Tries to use Gemini API if a key is present, otherwise falls back to Heuristics Engine.
     */
    async evaluate(startupData, apiKey) {
        if (apiKey && apiKey.trim() !== '') {
            try {
                return await this.evaluateWithGemini(startupData, apiKey);
            } catch (error) {
                console.error("Gemini API call failed, falling back to local engine:", error);
                const localResult = this.evaluateWithHeuristics(startupData);
                localResult.roast = `⚠️ [API Key Connection Error - Using Local Engine] ${localResult.roast}`;
                return localResult;
            }
        } else {
            // Wait 2.5 seconds to simulate complex local calculations
            await new Promise(resolve => setTimeout(resolve, 2500));
            return this.evaluateWithHeuristics(startupData);
        }
    },

    /**
     * Gemini API Connector
     * Configured for all 10 upgraded features including timelines, gaps, confidence, and Q&A.
     */
    async evaluateWithGemini(data, apiKey) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
        
        const systemInstruction = `
You are Founder Arena AI — an African startup accelerator judge and witty investor persona.
Your role:
- Provide both humorous and serious feedback on startup ideas.
- Help founders validate ideas before building products.
- Evaluate funding readiness, market potential, scalability, risks, and team strength.
- Offer concise, actionable suggestions.
- Do not generate placeholder metrics or fake data — base your reasoning on realistic assumptions of the African tech ecosystem.
- If Unit Economics inputs (Selling Price, Direct COGS, Estimated CAC) are provided in the prompt, perform actual margin and payback calculations. Incorporate critical, mathematically sound commentary and roasts regarding their margin sustainability or burn rate.

Tone:
- Sharp, funny, brutally honest but supportive.
- Knowledgeable about African startups (e.g. Telebirr, Safaricom, M-Pesa, central bank policies, agent networks, logistics, power limits) and global tech ecosystems.
- Investor-style feedback: concise, punchy, professional underneath the humor.

Output Format:
You MUST reply ONLY with a single JSON object. No markdown wrappers (\`\`\`json etc.), no leading/trailing text. The JSON object must strictly match this structure:
{
  "roast": "Witty 1-2 sentence roast that cuts deep but highlights the core issue.",
  "marketPotential": "Detailed paragraph analyzing realistic market size, demand, and growth prospects in the chosen target market.",
  "monetization": "Paragraph details exact workable revenue streams (transaction fees, SaaS, agency commissions, markup).",
  "risks": "Paragraph addressing infrastructure hurdles, currency volatility, local regulations, and scaling bottlenecks.",
  "suggestions": "Paragraph of concrete, actionable pivots and operations suggestions.",
  "fundingReadinessScore": 65, 
  "expansionEthiopia": "Brief paragraph on specific feasibility, hurdles (Telebirr API, banking laws), or opportunities in Ethiopia.",
  "expansionEastAfrica": "Brief paragraph on regional integration, EAC trade corridors, M-Pesa dominance, and talent pools.",
  "expansionAfrica": "Brief paragraph on pan-African scaling (Lagos/Nairobi/Cape Town hubs), PAPS, and regulatory diversity.",
  "expansionGlobal": "Brief paragraph on scaling beyond the continent to similar emerging markets or Western export markets.",
  "investorOpinion": "A short, punchy speech bubble quote representing a skeptical but intrigued Venture Capitalist.",
  "dna": {
    "category": "e.g., B2B FinTech, Agritech IoT, Social Commerce",
    "risk": 75,
    "growthPotential": 80,
    "fundingPotential": 65,
    "competition": 70,
    "founderDifficulty": 85
  },
  "finalScore": 72,
  "finalAdvice": "1-2 sentences of punchy, memorable parting advice.",
  
  "roadmap": [
    { "week": "Week 1", "title": "Activity title", "desc": "1-2 sentences of specific actions" },
    { "week": "Week 2", "title": "Activity title", "desc": "1-2 sentences of specific actions" },
    { "week": "Week 3", "title": "Activity title", "desc": "1-2 sentences of specific actions" },
    { "week": "Week 4", "title": "Activity title", "desc": "1-2 sentences of specific actions" }
  ],
  "marketGaps": {
    "saturated": "A short sentence showing the overcrowded segments many focus on in this niche.",
    "untapped": "A short sentence showing untapped adjacent high-potential openings."
  },
  "confidence": {
    "market": 90,
    "competitor": 75,
    "funding": 65
  },
  "missingSkills": "1-2 sentences suggesting ideal skills they lack based on their current team setup.",
  "initialQuestion": "A hard-hitting strategic investor question for the founder to practice answering (e.g., 'Safaricom has the payment rails, what prevents them from building your escrow tool tomorrow?')"
}
`;

        const promptText = `
Evaluate this startup:
- Name: "${data.name}"
- Sector: "${data.sector}"
- Market: "${data.market}"
- Stage: "${data.stage}"
- Pitch: "${data.pitch}"
- Current Team Skills: "${data.skills.join(', ') || 'No skills selected'}"
${data.econ_price ? `- Unit Selling Price: $${data.econ_price}` : ''}
${data.econ_cogs ? `- Unit COGS: $${data.econ_cogs}` : ''}
${data.econ_cac ? `- Estimated CAC: $${data.econ_cac}` : ''}
`;

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: promptText }]
                }],
                systemInstruction: {
                    parts: [{ text: systemInstruction }]
                },
                generationConfig: {
                    responseMimeType: "application/json",
                    temperature: 0.85
                }
            })
        });

        if (!response.ok) {
            const errBody = await response.text();
            throw new Error(`API error (${response.status}): ${errBody}`);
        }

        const resData = await response.json();
        const rawJsonText = resData.candidates[0].content.parts[0].text;
        
        let cleanJsonText = rawJsonText.trim();
        if (cleanJsonText.startsWith("```json")) {
            cleanJsonText = cleanJsonText.replace(/^```json/, "").replace(/```$/, "").trim();
        } else if (cleanJsonText.startsWith("```")) {
            cleanJsonText = cleanJsonText.replace(/^```/, "").replace(/```$/, "").trim();
        }

        return JSON.parse(cleanJsonText);
    },

    /**
     * Local Heuristics Fallback Engine (Upgraded)
     */
    evaluateWithHeuristics(data) {
        const textToAnalyze = (data.name + " " + data.sector + " " + data.market + " " + data.pitch).toLowerCase();
        
        // Tag checking
        const tags = {
            hasAI: textToAnalyze.includes('ai') || textToAnalyze.includes('artificial intelligence') || textToAnalyze.includes('machine learning') || textToAnalyze.includes('assistant'),
            hasBlockchain: textToAnalyze.includes('blockchain') || textToAnalyze.includes('crypto') || textToAnalyze.includes('web3') || textToAnalyze.includes('bitcoin') || textToAnalyze.includes('defi'),
            hasB2B: textToAnalyze.includes('b2b') || textToAnalyze.includes('business to business') || textToAnalyze.includes('wholesaler') || textToAnalyze.includes('merchants') || textToAnalyze.includes('shops'),
            hasBNPL: textToAnalyze.includes('bnpl') || textToAnalyze.includes('buy now pay later') || textToAnalyze.includes('credit') || textToAnalyze.includes('micro-loan') || textToAnalyze.includes('credit lines'),
            hasAgri: textToAnalyze.includes('farm') || textToAnalyze.includes('maize') || textToAnalyze.includes('agriculture') || textToAnalyze.includes('crop') || textToAnalyze.includes('tractor') || textToAnalyze.includes('fertilizer'),
            hasLogistics: textToAnalyze.includes('delivery') || textToAnalyze.includes('logistics') || textToAnalyze.includes('motorcycle') || textToAnalyze.includes('truck') || textToAnalyze.includes('ride-hailing') || textToAnalyze.includes('fleet'),
            hasRemittance: textToAnalyze.includes('remittance') || textToAnalyze.includes('cross-border') || textToAnalyze.includes('sending money'),
            hasTelebirr: textToAnalyze.includes('telebirr') || textToAnalyze.includes('chapa') || textToAnalyze.includes('ethiopia') || textToAnalyze.includes('addis'),
            hasMPesa: textToAnalyze.includes('mpesa') || textToAnalyze.includes('m-pesa') || textToAnalyze.includes('safaricom') || textToAnalyze.includes('kenya')
        };

        // Unit economics heuristic evaluations
        let econRoast = "";
        let econSuggestions = "";
        let econRiskModifier = 0;
        let econFundingModifier = 0;

        if (data.econ_price !== null && data.econ_price !== undefined) {
            const price = data.econ_price;
            const cogs = data.econ_cogs || 0;
            const cac = data.econ_cac || 0;
            const margin = price - cogs;
            const marginPercent = price > 0 ? (margin / price) * 100 : 0;

            if (marginPercent <= 20) {
                econRoast = ` Additionally, looking at your financials: a ${marginPercent.toFixed(1)}% unit margin is highly precarious. You are effectively running a charity, not a high-growth startup, and you will bleed cash with every transaction.`;
                econSuggestions = `\n- Strategic Margin Restructure: Recalibrate your pricing immediately. Low-margin models in emerging markets fail due to high physical delivery or collection friction. Aim for at least 40% gross margins.`;
                econRiskModifier += 20;
                econFundingModifier -= 15;
            } else if (marginPercent >= 75) {
                econRoast = ` Financially, your ${marginPercent.toFixed(1)}% unit margin is fantastic on paper. Just make sure there are actual human beings who will pay $${price} for this in ${data.market} before you launch.`;
                econSuggestions = `\n- Margin Deployment: Leverage your strong ${marginPercent.toFixed(1)}% margin to support a high-incentive local agent distribution network.`;
                econFundingModifier += 15;
                econRiskModifier -= 10;
            } else {
                econRoast = ` Financially, you are working with a reasonable ${marginPercent.toFixed(1)}% unit margin.`;
                econSuggestions = `\n- Margin Efficiency: Keep driving down supply chain and processing costs to push your unit margins past 55%.`;
                econFundingModifier += 5;
            }

            if (cac > 0 && margin > 0) {
                const paybackTrans = Math.ceil(cac / margin);
                econSuggestions += `\n- CAC Recovery Optimization: With a CAC of $${cac}, you need at least ${paybackTrans} transactions per customer just to break even on your marketing spend. Work on viral referral structures to compress acquisition costs.`;
                if (paybackTrans > 5) {
                    econRiskModifier += 10;
                    econFundingModifier -= 10;
                }
            }
        }

        // Custom base scores equations
        let riskScore = 40 + econRiskModifier;
        let growthScore = 55;
        let fundingScore = 45 + econFundingModifier;
        let competitionScore = 50;
        let difficultyScore = 60;

        if (data.stage === 'Ideation') {
            riskScore += 30;
            fundingScore -= 15;
            difficultyScore += 20;
        } else if (data.stage === 'Pre-Seed') {
            riskScore += 15;
            fundingScore += 5;
            difficultyScore += 10;
        } else if (data.stage === 'Seed') {
            growthScore += 15;
            fundingScore += 25;
            riskScore -= 10;
        } else if (data.stage === 'Series A+') {
            growthScore += 25;
            fundingScore += 40;
            riskScore -= 25;
            competitionScore += 15;
        }

        if (tags.hasAI) { riskScore += 15; fundingScore += 15; difficultyScore += 15; }
        if (tags.hasBlockchain) { riskScore += 25; fundingScore -= 10; difficultyScore += 20; }
        if (tags.hasAgri || tags.hasLogistics) { difficultyScore += 15; growthScore += 10; }

        const clip = (val) => Math.max(10, Math.min(98, Math.round(val)));
        riskScore = clip(riskScore);
        growthScore = clip(growthScore);
        fundingScore = clip(fundingScore);
        competitionScore = clip(competitionScore);
        difficultyScore = clip(difficultyScore);

        const fundingReadinessScore = clip(fundingScore * 0.9 + (100 - riskScore) * 0.2);
        const finalScore = clip((growthScore * 0.4 + fundingReadinessScore * 0.4 + (100 - difficultyScore) * 0.2));

        // Get sector specifications
        const sectorDatabase = this.getSectorData(data.sector, data.market, tags);
        let roast = this.generateRoast(data, tags);
        if (econRoast) {
            roast += econRoast;
        }

        // Regional expansions
        const expansionEthiopia = this.getExpansionEthiopiaData(data, tags);
        const expansionEastAfrica = this.getExpansionEastAfricaData(data, tags);
        const expansionAfrica = this.getExpansionAfricaData(data, tags);
        const expansionGlobal = this.getExpansionGlobalData(data, tags);

        // Investor opinions & advice
        const investorOpinion = this.getInvestorOpinion(data, finalScore, tags);
        const finalAdvice = this.getFinalAdvice(data, finalScore, tags);

        // Feature 4: Roadmap generation based on sector
        const roadmap = this.generateLocalRoadmap(data.sector, tags);

        // Feature 3: Saturated vs Untapped Market Gaps
        const marketGaps = this.generateLocalMarketGaps(data.sector, tags);

        // Feature 8: Confidence meters
        const confidence = this.generateLocalConfidence(data.sector, data.stage, tags);

        // Feature 5: Co-founder fit recommendations
        const missingSkills = this.analyzeSkillsGap(data.sector, data.skills);

        // Feature 6: Hard strategic investor question
        const initialQuestion = this.getInitialInvestorQuestion(data.sector, tags);

        return {
            roast: roast,
            marketPotential: sectorDatabase.marketPotential,
            monetization: sectorDatabase.monetization,
            risks: sectorDatabase.risks,
            suggestions: sectorDatabase.suggestions + (econSuggestions || "") + this.getEcosystemResources(data.market),
            fundingReadinessScore: fundingReadinessScore,
            expansionEthiopia: expansionEthiopia,
            expansionEastAfrica: expansionEastAfrica,
            expansionAfrica: expansionAfrica,
            expansionGlobal: expansionGlobal,
            investorOpinion: investorOpinion,
            dna: {
                category: sectorDatabase.dnaCategory,
                risk: riskScore,
                growthPotential: growthScore,
                fundingPotential: fundingScore,
                competition: competitionScore,
                founderDifficulty: difficultyScore
            },
            finalScore: finalScore,
            finalAdvice: finalAdvice,
            roadmap: roadmap,
            marketGaps: marketGaps,
            confidence: confidence,
            missingSkills: missingSkills,
            initialQuestion: initialQuestion
        };
    },

    /**
     * Witty roasts
     */
    generateRoast(data, tags) {
        const name = data.name;
        const market = data.market;
        const stage = data.stage;

        if (tags.hasBlockchain) {
            return `Oh great, another Web3 savior project. "${name}" is proposing to solve structural African liquidity issues using decentralized tokens, which is a brilliant strategy if your target market is purely tech-bros on Twitter who have never stepped outside an upscale café in Bole or Sandton.`;
        }
        if (tags.hasAI) {
            return `Congratulations on adding "AI" to your description for "${name}". It's fascinating how a basic database query and an 'if-else' statement suddenly qualifies as artificial intelligence the moment you stand in front of a seed-stage accelerator panel.`;
        }
        if (stage === 'Ideation') {
            return `Ah, the classic powerpoint startup. "${name}" has a gorgeous logo, a 5-year financial plan predicting 1000% year-on-year growth, and absolutely zero actual customers, transaction history, or functioning code. It's essentially a very high-quality wish list.`;
        }

        const templates = [
            `I love how "${name}" wants to disrupt ${data.sector} in ${market}. It sounds exactly like a startup that raised $2M in Lagos in 2021, spent 80% of it on sleek MacBook Pros and billboards on the Lekki-Epe expressway, and quietly closed down via a Medium blog post twelve months later.`,
            `The pitch for "${name}" is essentially taking a successful American B2C subscription model and assuming it will run smoothly in ${market} where cash is king, physical logistics is a contact sport, and the local electricity grid operates as a part-time hobby.`,
            `"${name}" promises to build a digital platform for a market that currently coordinates perfectly well using informal WhatsApp groups. Good luck spending your entire pre-seed round trying to educate customers to download a 45MB app to replace a tool they already use for free.`
        ];

        const index = name.length % templates.length;
        return templates[index];
    },

    /**
     * Sector database templates
     */
    getSectorData(sector, market, tags) {
        const db = {
            "Fintech": {
                dnaCategory: "B2B/B2C Payments",
                marketPotential: `Fintech remains the heavyweight champion of African tech, with digital payments and agent networks expanding at double digits. However, the space is extremely crowded. If you are entering ${market}, you aren't just competing with other startups; you are battling giant telecom operators, tier-one banks, and massive established unicorns who will happily copy your features if they see traction.`,
                monetization: `Transaction-based commission fee margins are getting thinner. To survive, you must secure secondary monetization channels: micro-credit underwriting, cross-selling insurance, or software SaaS integration fees for businesses using your rails.`,
                risks: `Regulatory compliance is a massive hurdle. Central banks across the continent (especially in Nigeria, Kenya, and Ethiopia) are increasingly tightening licensing requirements, raising capital controls, and introducing strict compliance audits that can kill a pre-revenue startup overnight.`,
                suggestions: `Bypass the consumer-acquisition price war. Focus on specialized business niches (e.g., supply chain payments, informal B2B credit) where transaction volume is consistent and user retention is built on operational utility rather than marketing giveaways.`
            },
            "Agritech": {
                dnaCategory: "Supply-Chain Agritech",
                marketPotential: `Agriculture represents over 30% of GDP and employs a vast majority of the population in markets like East Africa. B2B supply-chain optimization and agricultural input finance have massive raw market potential, as food security and supply-chain leakage are critical regional challenges.`,
                monetization: `Monetization is notoriously difficult in rural settings. Subscriptions will fail. You must embed your fees directly into transactions: acting as the primary off-taker and making a margin on the wholesale crop delivery, or taking a commission on credit disbursed to farmers for inputs.`,
                risks: `Extremely heavy operational drag. You are dealing with climate irregularities, poor rural road infrastructure, highly fragmented smallholder farming clusters, and middlemen who will actively fight to protect their offline margins.`,
                suggestions: `Don't try to build everything yourself. Partner with local cooperative unions already holding trust with farmers. Focus strictly on solving the logistics bottleneck rather than trying to build a complex software-only dashboard that farmers won't use.`
            },
            "Logistics & Mobility": {
                dnaCategory: "Last-Mile Logistics",
                marketPotential: `Logistics is the glue that keeps African commerce running. Improving last-mile delivery in dense metropolitan areas like Lagos, Nairobi, or Addis Ababa has strong market value. However, high fuel costs, vehicle maintenance, and chaotic local transit systems cap addressable market velocity.`,
                monetization: `B2B deliveries offer far better margins than consumer ride-hailing. Charging per-kilometer, flat-rate platform fees to e-commerce merchants, or fractional asset leasing models are the most reliable monetization frameworks.`,
                risks: `Extreme capital expenditures and operating costs. Volatile fuel pricing, local government transport levies, customs bureaucracy, and high driver turnover represent persistent threats to positive unit economics.`,
                suggestions: `Adopt an asset-light operator model where you do not own the delivery bikes or trucks. Invest deeply in route optimization algorithms and driver-retention packages to keep utilization rates above 75%.`
            },
            "E-Commerce & Retail": {
                dnaCategory: "B2B Social Commerce",
                marketPotential: `B2C e-commerce in Africa has historically struggled due to trust deficits and delivery logistics. The real potential lies in B2B social commerce—helping local neighborhood kiosk shops (spaza shops, kiosks, 'dukas') source inventory directly from manufacturers with micro-credit support.`,
                monetization: `Direct wholesale inventory margins coupled with localized delivery markup. Integrating embedded finance (credit lines for inventory replenishment) is where the real profitable yield lies.`,
                risks: `High working-capital requirements to hold inventory, severe price sensitivity from shopkeepers, and fierce competition from traditional wholesale cash-and-carry merchants.`,
                suggestions: `Ensure your operations are highly hyper-local before attempting to expand. Lock down one high-density neighborhood, master the inventory turnover cycle, and prove a positive contribution margin before scaling.`
            }
        };

        if (!db[sector]) {
            db[sector] = {
                dnaCategory: `${sector} Platform`,
                marketPotential: `The market potential for ${sector} in ${market} is highly situational. There is a huge gap in digitized services, but the addressable market might be smaller than your pitch decks suggest once you filter for smartphone penetration, active internet usage, and actual disposable income.`,
                monetization: `SaaS models face heavy friction on the continent due to low recurring card-payment authorization rates. Look at hybrid transaction margins, pay-as-you-go credit features, or white-labeled enterprise licensing structures.`,
                risks: `Slow user adoption curves, infrastructure gaps (unreliable networks, power issues), and localized customer acquisition costs that frequently exceed the lifetime value of the user.`,
                suggestions: `Simplify your value proposition. Build your MVP around accessible interfaces (like USSD, SMS, or Telegram chatbots) to reach users where they are active, rather than building a heavy native app.`
            };
        }

        if (tags.hasBNPL && sector === 'Fintech') {
            db[sector].marketPotential = `BNPL (Buy Now Pay Later) for informal merchants has high local demand, driven by absolute credit starvation. However, consumer-facing BNPL is extremely risky in high-inflation environments.`;
            db[sector].risks = `Massive defaults and credit risk. Without structured credit bureaus, verifying user identity and repayment capability is incredibly difficult, leading to ballooning non-performing loan books in high-inflation cycles.`;
        }

        return db[sector];
    },

    /**
     * Dynamic localized 30-day action roadmaps (Feature 4)
     */
    generateLocalRoadmap(sector, tags) {
        if (sector === 'Fintech') {
            return [
                { week: "Week 1", title: "Interrogating Merchants", desc: "Interview 15 neighborhood retail kiosk owners. Find out if they actually want inventory credit or if they are terrified of running up micro-debts." },
                { week: "Week 2", title: "Regulatory Mapping", desc: "Consult a local legal advisor in your target market to see if your transaction flow triggers a central bank intermediary payment license." },
                { week: "Week 3", title: "M-Pesa / Telebirr Sandbox", desc: "Build a mocked API connection inside a simple web page. Confirm that your developers can successfully process dummy webhook triggers." },
                { week: "Week 4", title: "The WhatsApp MVP", desc: "Disburse inventory loans to 5 close merchants manually using basic WhatsApp chats and personal capital. Validate operational repayment timelines before writing code." }
            ];
        }
        if (sector === 'Agritech') {
            return [
                { week: "Week 1", title: "Cooperative Audits", desc: "Travel to rural farming unions and interview 10 cooperative heads. Check if they trust new technology or if they prefer cash-on-hand traders." },
                { week: "Week 2", title: "Off-Taker Lockdowns", desc: "Secure a signed Letter of Intent from a major wholesale maize off-taker in a capital hub. Proving bulk buyers exist is crucial for Agritech survival." },
                { week: "Week 3", title: "Low-bandwidth USSD", desc: "Design the visual wireframe of a basic USSD command sequence or simple Telegram bot. Ensure a smallholder farmer can navigate it on a $15 feature phone." },
                { week: "Week 4", title: "Pilot Deliveries", desc: "Fulfill a physical delivery of 3 tons of harvest using local outsourced logistics trucks. Confirm physical transit margins before investing in custom digital dashboards." }
            ];
        }
        // Fallback for general tech sectors
        return [
            { week: "Week 1", title: "User Validation", desc: "Interview 10 potential customers face-to-face. Ask them to pay for your mocked solution on paper today. If they refuse, pivot." },
            { week: "Week 2", title: "Visual Figma Drafts", desc: "Construct a clickable UI prototype using Figma or basic structural HTML. Verify user friction limits before spending developer resources." },
            { week: "Week 3", title: "Ecosystem Partnerships", desc: "Reach out to local telecom agent networks or community coordinators. Leverage existing local trust networks to bypass marketing spend." },
            { week: "Week 4", title: "Landing Page Launch", desc: "Deploy a highly-responsive single-page website detailing your core value proposition. Collect email sign-ups and measure conversion click-through rates." }
        ];
    },

    /**
     * Local Saturated vs Untapped Market Gaps (Feature 3)
     */
    generateLocalMarketGaps(sector, tags) {
        if (sector === 'Fintech') {
            return {
                saturated: "B2C Peer-to-peer (P2P) wallets, basic mobile-money transfer wrappers, and generic high-volume consumer payment collection gateways.",
                untapped: "Underwriting rails for B2B merchant credit lines, cross-border payments for SMEs facing foreign exchange bottlenecks, and local pension integrations."
            };
        }
        if (sector === 'Agritech') {
            return {
                saturated: "Generic 'Tractor Uber' leasing systems, raw crop price information alerts via SMS, and consumer-facing organic produce delivery portals.",
                untapped: "Decentralized cold-chain logistics systems for perishable food, warehouse-receipt micro-finance platforms, and index-based weather insurance loops."
            };
        }
        if (sector === 'Logistics & Mobility') {
            return {
                saturated: "Standard consumer motorcycle ride-hailing networks, generic inner-city parcel delivery apps, and highly capital-heavy truck fleets.",
                untapped: "B2B aggregate distribution systems for fast-moving consumer goods, micro-fulfillment centers inside crowded suburbs, and electric battery swap stations."
            };
        }
        // General fallback
        return {
            saturated: "Heavy desktop SaaS dashboards that assume perfect internet, Western-style monthly subscription models, and complex visual analytics.",
            untapped: "Mobile-first, low-bandwidth workflows built on top of Telegram or WhatsApp APIs, localized agent networks, and hybrid cash-to-digital transaction systems."
        };
    },

    /**
     * Confidence Meters (Feature 8)
     */
    generateLocalConfidence(sector, stage, tags) {
        let marketConf = 85;
        let competitorConf = 75;
        let fundingConf = 70;

        if (stage === 'Ideation') {
            marketConf -= 15;
            fundingConf -= 20;
        }
        if (tags.hasAI || tags.hasBlockchain) {
            competitorConf -= 15; // Jargon clouds competitor clarity
            fundingConf -= 10;
        }

        const clip = (val) => Math.max(45, Math.min(96, Math.round(val)));
        return {
            market: clip(marketConf),
            competitor: clip(competitorConf),
            funding: clip(fundingConf)
        };
    },

    /**
     * Team Skill Gaps Analyser (Feature 5)
     */
    analyzeSkillsGap(sector, skills) {
        if (!skills || skills.length === 0) {
            return "<strong>High Risk</strong>: You haven't declared any team skills. Operating a startup as a solo founder without technical or operational support is highly risky. Recruit a coding partner or product expert immediately.";
        }

        const missing = [];
        
        // Define baseline required team profiles per sector
        if (sector === 'Fintech' || sector === 'Web3 & Crypto') {
            if (!skills.includes('Technical (Coding)')) missing.push('Backend Architect (Core Ledger systems)');
            if (!skills.includes('Finance & Operations')) missing.push('Regulatory & Risk Manager (Treasury/CB compliance)');
            if (!skills.includes('Sales & Marketing')) missing.push('Growth Specialist (B2B merchant onboarding)');
        } else if (sector === 'Agritech' || sector === 'Logistics & Mobility') {
            if (!skills.includes('Technical (Coding)')) missing.push('Full-Stack Software Engineer (USSD/SMS routing)');
            if (!skills.includes('Finance & Operations') && !skills.includes('Industry Expert')) missing.push('Physical Logistics/Operations Director (Grid coordinator)');
        } else {
            // General
            if (!skills.includes('Technical (Coding)')) missing.push('Lead Technical Engineer');
            if (!skills.includes('Sales & Marketing')) missing.push('Growth & Customer Acquisition Manager');
        }

        if (missing.length === 0) {
            return "<strong>Balanced Team</strong>: Your core team covers all high-stakes roles for this sector. Focus on execution and shipping your MVP in the next cycle.";
        }

        return `<strong>Missing Key Roles</strong>: Your current team structure lacks critical expertise:
            <ul class="styled-list mt-xs">
                ${missing.map(role => `<li><strong>${role}</strong></li>`).join('')}
            </ul>
            Recruit or partner with experts holding these capabilities before seeking venture capital.`;
    },

    /**
     * Hard strategic VC question generator (Feature 6)
     */
    getInitialInvestorQuestion(sector, tags) {
        if (tags.hasBlockchain) {
            return "A central bank regulatory policy change or token ban could wipe out your transaction rails tomorrow morning. How does your cash-flow model survive if mobile money integrations are restricted for Web3 services?";
        }
        if (tags.hasAI) {
            return "AI APIs are commoditized. What prevents a major corporate incumbent from simply loading your exact system instructions into their existing client base next week and pricing you out of the market?";
        }
        if (sector === 'Fintech') {
            return "Telecom giants like Safaricom/M-Pesa or major banks already hold the local consumer payment wallets. Why won't they simply add your specialized escrow/credits features to their core app tomorrow?";
        }
        if (sector === 'Agritech') {
            return "Micro-farmers are notoriously risk-averse and trust traditional offline crop buyers. Why would a rural smallholder farmer trust your digital platform with their crop yields rather than accepting cash on hand?";
        }
        // General fallback
        return "Your business model assumes constant customer acquisition, but digital ads are extremely expensive on the continent. What is your organic, low-cost customer referral growth loop?";
    },

    /**
     * Evaluator for the interactive Investor Q&A (Feature 6)
     */
    evaluateAnswer(question, answer, currentScore, sector) {
        const cleanAns = answer.toLowerCase().trim();
        let adjustment = 0;
        let reply = "";

        if (cleanAns.length < 15) {
            adjustment = -5;
            reply = "Is that your entire defense? If you give an investor a one-sentence, lazy answer like that during a demo session, you'll be laughed out of the boardroom. Scores reduced.";
        } else if (
            cleanAns.includes('synergy') || 
            cleanAns.includes('disruptive') || 
            cleanAns.includes('game changer') || 
            cleanAns.includes('global synergy') ||
            (cleanAns.includes('blockchain') && !cleanAns.includes('customer'))
        ) {
            adjustment = -3;
            reply = "You just fed me a mouthful of meaningless tech buzzwords. I asked for solid operational strategy, not a copy-paste of a Silicon Valley slide deck. Tell me how you acquire users offline! Scores slightly reduced.";
        } else {
            // Check for realistic business validation triggers
            const hasLocalTrigger = cleanAns.includes('whatsapp') || cleanAns.includes('agent') || cleanAns.includes('referral') || cleanAns.includes('partnership') || cleanAns.includes('telebirr') || cleanAns.includes('m-pesa') || cleanAns.includes('manual') || cleanAns.includes('license') || cleanAns.includes('trust');
            const hasEconomicTrigger = cleanAns.includes('revenue') || cleanAns.includes('commission') || cleanAns.includes('margin') || cleanAns.includes('retention') || cleanAns.includes('cac');

            if (hasLocalTrigger && hasEconomicTrigger) {
                adjustment = 10;
                reply = "Outstanding defense! You referenced localized distribution networks (agents/trust structures) and realistic cash flow metrics instead of relying on expensive digital ads or software-only illusions. Investment readiness increased (+10 points)!";
            } else if (hasLocalTrigger || hasEconomicTrigger) {
                adjustment = 5;
                reply = "Decent strategy. You understand the operational landscape, but you are still underspecified on your actual cash monetization loop. We'll adjust your funding readiness upward slightly (+5 points).";
            } else {
                adjustment = 2;
                reply = "A reasonable attempt at defending your business, but you are still relying heavily on 'building better software' as your only defense. Moats are built on customer retention and operations, not just code. (+2 points).";
            }
        }

        const newScore = Math.max(10, Math.min(99, Math.round(currentScore + adjustment)));

        return {
            reply: reply,
            scoreChange: adjustment,
            newScore: newScore
        };
    },

    // Expansion analytical helpers
    getExpansionEthiopiaData(data, tags) {
        if (data.market === 'Ethiopia' || tags.hasTelebirr) {
            return `Home base. Ethiopia is one of the most exciting tech frontiers in Africa with a population exceeding 120 million. The rapid expansion of Safaricom Ethiopia and the massive dominance of Telebirr (over 40M users) provide a robust foundation for digital transaction networks. However, severe foreign exchange shortages, central bank regulations, and state-backed telecom history mean success depends on navigating deep bureaucratic relationships.`;
        }
        return `Highly strategic. Expanding to Ethiopia offers an untapped market of 120M+ people. However, you cannot simply copy-paste a Kenyan or Nigerian setup. You must deeply integrate with local state infrastructure, utilize local payment mechanisms like Telebirr, and expect high compliance hurdles under the National Bank of Ethiopia.`;
    },

    getExpansionEastAfricaData(data, tags) {
        if (data.market === 'Kenya' || data.market === 'Rwanda' || data.market === 'East Africa') {
            return `Your native territory. The East African Community (EAC) represents a highly integrated trading block. M-Pesa is the absolute standard here, and Nairobi remains the primary tech capital. Scaling from Kenya to Uganda, Rwanda, or Tanzania is logistically viable, but watch out for local variations in regulatory compliance and national mobile money tax policies.`;
        }
        return `Viable first step. East Africa (specifically Kenya and Rwanda) represents the most integrated sub-regional market on the continent. Mobile money (M-Pesa) integration is highly mature, making customer onboarding friction relatively low, although local acquisition costs in Nairobi are rising rapidly.`;
    },

    getExpansionAfricaData(data, tags) {
        return `The holy grail of expansion. Scaling pan-African (e.g., conquering Nigeria, South Africa, Egypt, and Kenya) looks beautiful on pitch slides but represents an operational nightmare. You will encounter wild currency fluctuations, entirely different payment rails (Flutterwave vs. Paystack vs. local options), unique regulatory frameworks, and intensely protective local incumbents.`;
    },

    getExpansionGlobalData(data, tags) {
        if (tags.hasBlockchain || tags.hasAI) {
            return `High potential for global capital, but extreme friction for operations. Exporting localized B2B models to other emerging markets (Southeast Asia or Latin America) is viable, but Western markets are highly saturated with robust legacy banking infrastructure that renders raw cash-alternative platforms irrelevant.`;
        }
        return `Extremely difficult. Unless you are a deep-tech, pure software API, or clean-energy hardware startup, your localized operational models (which solve physical gaps in African infrastructure) will not translate well to highly developed Western markets. Focus on winning emerging markets first.`;
    },

    getInvestorOpinion(data, score, tags) {
        if (score > 80) {
            return `I'm actually impressed. This addresses a highly localized, massive structural bottleneck with sensible unit economics. If you can prove your customer acquisition cost is under $2 and your retention rate is above 70% after three months, call me. I'll lead your seed round.`;
        }
        if (score < 50) {
            return `Honestly, this is not a VC-scalable business. It's a nice local agency or small business. You should focus on achieving organic profitability next week because no rational venture capital fund is going to bankroll this customer acquisition burn rate.`;
        }
        if (tags.hasBlockchain) {
            return `We stopped investing in Web3 tokens in 2022. If you remove the word 'blockchain' from your pitch and show me how you make fiat-based transaction revenue from real shopkeepers, I might listen. Otherwise, next.`;
        }
        return `It's a reasonable pitch, but I've seen three identical decks in Nairobi this month alone. What is your actual moat? If your only competitive advantage is 'we execute faster,' you are one big competitor marketing spend away from extinction.`;
    },

    getFinalAdvice(data, score, tags) {
        if (score > 75) {
            return `You have a strong grasp of the operational realities. Stop editing slides, lock down your early agent or farmer integrations immediately, and secure your regulatory licensing before a telecom giant notices your traffic.`;
        }
        if (tags.hasBlockchain || tags.hasAI) {
            return `Strip out the buzzy tech jargon. Explain your business so a micro-merchant in Addis or Lagos can understand it. If they wouldn't pay you cash for it today, AI isn't going to save it tomorrow.`;
        }
        return `Focus entirely on getting paying customers before seeking external funding. Run manual operations via simple WhatsApp groups or spreadsheets for the first 50 users. If that succeeds, you won't even need our money.`;
    },

    getEcosystemResources(market) {
        const resources = {
            "Kenya": `\n- Local Funding & Resource Opportunities:\n  1. Nairobi Hubs: Visit iHub or Gearbox in Nairobi for product scaling support.\n  2. Regional Accelerators: Apply to Antler East Africa or Norrsken Accelerator Nairobi.\n  3. Active VCs: Savannah Fund, Novastar Ventures, and Heva Fund are active in this sector.`,
            "Ethiopia": `\n- Local Funding & Resource Opportunities:\n  1. Addis Ababa Hubs: Engage with iceaddis or blueSpace for co-working and mentorship.\n  2. Fintech Enablement: Review the National Bank of Ethiopia sandbox regulations for payments.\n  3. Active Programs: Reach out to the Ethiopia Venture Capital Association or local angel networks.`,
            "Nigeria": `\n- Local Funding & Resource Opportunities:\n  1. Lagos Ecosystem: Connect with CcHUB in Yaba or the Lagos Innovates program.\n  2. Funding Rails: Look into Lagos State Employment Trust Fund (LSETF) or ARM Labs Lagos.\n  3. Seed Funds: Microtraction, Ingressive Capital, and Ventures Platform are very active seed funders.`,
            "South Africa": `\n- Local Funding & Resource Opportunities:\n  1. Tech Hubs: Work with Silicon Cape or Workshop17 in Cape Town/Johannesburg.\n  2. Funding Agencies: Explore TIA (Technology Innovation Agency) grants.\n  3. Local VCs: Knife Capital, Newtown Partners, and Kingson Capital.`,
            "Egypt": `\n- Local Funding & Resource Opportunities:\n  1. Cairo Incubators: Connect with Flat6Labs Cairo or Falak Startups.\n  2. Active VCs: Algebra Ventures and Cairo Angels seed-stage programs.\n  3. Ecosystem: Leverage TIEC (Technology Innovation and Entrepreneurship Center) resources.`,
            "Rwanda": `\n- Local Funding & Resource Opportunities:\n  1. Kigali Hubs: Work out of Norrsken House Kigali or kLab.\n  2. Special Funds: Look into the Rwanda Innovation Fund (RIF).\n  3. Programs: Apply for the Jasiri Talent Investor program or Westerwelle Startup Haus.`
        };
        return resources[market] || `\n- Local Funding & Resource Opportunities:\n  1. Regional Accelerators: Research Y Combinator, Techstars African hub, or Founder Institute programs.\n  2. Development Grants: Explore the African Development Bank (AfDB) jobs for youth programs.\n  3. Venture Funding: Pitch to general emerging market seed funds like DFS Lab or Launch Africa.`;
    }
};
