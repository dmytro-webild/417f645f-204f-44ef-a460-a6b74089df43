"use client";

import { ThemeProvider } from '@/providers/themeProvider/ThemeProvider';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import { Wallet, TrendingUp, Award, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

export default function DashboardPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div className="pt-24 pb-12 px-4">
        <MetricCardThree
          animationType="slide-up"
          textboxLayout="default"
          title="My Dashboard"
          description="Overview of your wallet and active investments."
          useInvertedBackground={false}
          metrics={[
            { id: '1', icon: Wallet, title: 'Wallet Balance', value: '₦1,250,000' },
            { id: '2', icon: TrendingUp, title: 'Daily Earnings', value: '₦12,500' },
            { id: '3', icon: Award, title: 'Total Return', value: '₦450,000' }
          ]}
        />
        <div className="mt-8 flex gap-4 justify-center">
           <button className="flex items-center gap-2 px-6 py-3 bg-primary rounded-lg text-white font-semibold"><ArrowUpCircle size={20}/> Deposit</button>
           <button className="flex items-center gap-2 px-6 py-3 border rounded-lg font-semibold"><ArrowDownCircle size={20}/> Withdraw</button>
        </div>
      </div>
    </ThemeProvider>
  );
}