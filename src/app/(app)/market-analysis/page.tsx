import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { PageHeader } from '@/components/page-header'
import { nseStocks } from '@/lib/mock-data'
import { ArrowDown, ArrowUp, BrainCircuit, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function MarketAnalysisPage() {
  const kshFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 2,
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title="NSE Market Analysis"
        description="Insights and AI-powered analysis on the Nairobi Securities Exchange."
      />
      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>NSE Stock Watch</CardTitle>
            <CardDescription>
              Live market data for key publicly traded companies in Kenya.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Sector</TableHead>
                  <TableHead className="text-right">Price (KES)</TableHead>
                  <TableHead className="text-right">Day's Change</TableHead>
                  <TableHead className="text-right">Volume</TableHead>
                  <TableHead className="text-center">AI Analysis</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {nseStocks.map((stock) => (
                  <TableRow key={stock.ticker}>
                    <TableCell>
                      <div className="font-medium">{stock.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {stock.ticker}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{stock.sector}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold">
                      {kshFormatter.format(stock.price)}
                    </TableCell>
                    <TableCell
                      className={cn('text-right', {
                        'text-green-600 dark:text-green-400':
                          stock.change > 0,
                        'text-red-600 dark:text-red-400': stock.change < 0,
                      })}
                    >
                      <div className="flex items-center justify-end gap-1">
                        {stock.change > 0 ? (
                          <ArrowUp className="h-4 w-4" />
                        ) : (
                          <ArrowDown className="h-4 w-4" />
                        )}
                        {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {stock.volume.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center">
                      <Button variant="ghost" size="sm">
                        <BrainCircuit className="mr-2 h-4 w-4" />
                        Generate Thesis
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

       <Card className="bg-secondary/50 border-dashed border-primary/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BrainCircuit className="text-primary" />
              AI Investment Thesis: Safaricom PLC (SCOM)
            </CardTitle>
            <CardDescription>
              This is a sample of an AI-generated investment thesis. This would be dynamically generated in a real application.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
             <p><strong className="text-foreground">Bull Case:</strong> Market dominance in telecommunications and mobile money (M-PESA) provides a significant moat. Continued data growth, expansion into financial services, and regional ventures (e.g., Ethiopia) offer strong upside potential. The company has a consistent history of dividend payments, appealing to income-focused investors.</p>
             <p><strong className="text-foreground">Bear Case:</strong> Regulatory risks, including potential price caps on M-PESA and data, remain a key concern. Increased competition in the fintech space and macroeconomic headwinds in Kenya could impact consumer spending and profitability. The stock is sensitive to foreign investor sentiment.</p>
             <p><strong className="text-foreground">Conclusion:</strong> A core holding for any Kenya-focused portfolio, but investors should monitor regulatory developments closely. The long-term growth story remains intact, supported by strong fundamentals and strategic initiatives.</p>
          </CardContent>
        </Card>
    </div>
  )
}
