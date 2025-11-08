import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { pointHistory } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function HistoryPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Points History</CardTitle>
          <CardDescription>
            A complete history of all your point transactions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Points</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pointHistory.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                    {transaction.date}
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{transaction.description}</div>
                    <div className="text-sm text-muted-foreground md:hidden">
                      {transaction.date}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={
                        transaction.type === 'earned' ? 'default' : 'destructive'
                      }
                      className="rounded-md"
                    >
                      {transaction.type === 'earned'
                        ? `+${transaction.points}`
                        : transaction.points}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
