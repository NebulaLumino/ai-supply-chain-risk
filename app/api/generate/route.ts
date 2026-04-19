import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });

export async function POST(req: NextRequest) {
  try {
    const { company, industry, suppliers, riskTypes, regions, concentration } = await req.json();
    const supplierList = suppliers ? suppliers.split('\n').filter(Boolean) : [];

    const prompt = `You are a senior supply chain risk analyst and operations strategist.

Generate a comprehensive Supply Chain Disruption Risk Assessment Report for ${company}.

**Context:**
- Company: ${company}
- Industry: ${industry}
- Key Suppliers: ${supplierList.length > 0 ? supplierList.map((s: string) => `• ${s}`).join('\n') : 'Not specified — use general analysis'}
- Risk Categories: ${riskTypes.join(', ')}
- Operating Regions: ${regions || 'Global'}
- Supplier Concentration: ${concentration}

Generate a complete risk assessment report:

## 1. EXECUTIVE SUMMARY
Overview of supply chain risk posture, top threats, and recommended priorities.

## 2. SUPPLIER RISK PROFILE
Analysis of each major supplier including:
- Geographic concentration risk
- Financial stability assessment
- Single-source vs. dual-source evaluation
- Historical disruption incidents
- Risk Rating: [🔴 Critical | 🟠 High | 🟡 Medium | 🟢 Low]

## 3. DISRUPTION RISK ANALYSIS
For each selected risk category, provide:
- Current risk level (1-10)
- Key drivers and contributing factors
- Probability assessment (Likelihood: Low/Medium/High/Very High)
- Impact assessment (Impact: Low/Medium/High/Catastrophic)
- Recent examples or case studies

## 4. GEOGRAPHIC & GEOPOLITICAL RISKS
- Region-by-region disruption risk heat map
- Trade route vulnerabilities
- Political stability factors
- Climate/weather exposure

## 5. SUPPLY CHAIN VULNERABILITY MATRIX
Table format:
| Vulnerability | Likelihood | Impact | Velocity | Overall Risk |
Stress-test scenarios: demand surge, supplier failure, port closure, currency crisis.

## 6. RISK-MITIGATION STRATEGIES
Detailed mitigation plans including:
- Supplier diversification options
- Inventory buffering strategies (safety stock, strategic reserves)
- Alternative sourcing recommendations
- Contractual safeguards
- Technology/visibility improvements

## 7. CONTINGENCY & RESPONSE PLAN
- Early warning indicators
- Response protocols by risk type
- Communication plan
- Recovery time objectives (RTO)
- Business continuity considerations

## 8. RISK REGISTER SUMMARY
Formatted table with: Risk ID, Description, Category, Likelihood, Impact, Risk Score, Mitigation Owner, Status.

Format professionally with tables, risk matrices, and actionable recommendations.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 2000,
      temperature: 0.7,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
