-- RobotMowerBudget.com Live Chat, Affiliate Click Tracking & Article Catalog Tables
CREATE TABLE IF NOT EXISTS public.robotmowerbudget_chat_config (
  id TEXT PRIMARY KEY DEFAULT 'default',
  is_enabled BOOLEAN NOT NULL DEFAULT true,
  ai_model TEXT NOT NULL DEFAULT 'gpt-4o-mini',
  temperature NUMERIC(3,2) NOT NULL DEFAULT 0.45,
  max_messages_per_session INTEGER NOT NULL DEFAULT 25,
  daily_budget_usd NUMERIC(8,2) NOT NULL DEFAULT 5.00,
  welcome_message TEXT NOT NULL DEFAULT 'Hi! Tell me your US yard acreage, slope grade, tree cover, and current lawn service cost—and I will calculate your 5-year robot mower break-even timeline and recommend the exact Amazon model for your turf.',
  custom_instructions TEXT NOT NULL DEFAULT 'You are the official English-language Lawn Automation & ROI Advisor for RobotMowerBudget.com (US homeowner market). Always respond in crisp, practical US English. Calculate 5-year Total Cost of Ownership and recommend real Amazon models with ?tag=charlielingan-20.',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
