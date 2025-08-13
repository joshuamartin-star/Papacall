import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button
} from '@mui/material';

const mockData = {
  compliance: [
    { month: 'Mar', compliant: 80, nonCompliant: 20 },
    { month: 'Apr', compliant: 85, nonCompliant: 15 },
    { month: 'May', compliant: 90, nonCompliant: 10 },
    { month: 'Jun', compliant: 88, nonCompliant: 12 },
    { month: 'Jul', compliant: 92, nonCompliant: 8 },
    { month: 'Aug', compliant: 95, nonCompliant: 5 },
  ],
  assets: [
    { id: 1, name: 'Laptop-001', owner: 'Alice', status: 'Compliant', lastScan: '2025-08-01' },
    { id: 2, name: 'Server-002', owner: 'Bob', status: 'Non-Compliant', lastScan: '2025-08-05' },
  ],
  users: [
    { id: 1, name: 'Alice', role: 'Engineer', productivity: 'High' },
    { id: 2, name: 'Bob', role: 'Engineer', productivity: 'Medium' },
  ],
  vulnerabilities: [
    { id: 1, asset: 'Server-002', issue: 'Unpatched MS KB5005565', severity: 'High', found: '2025-08-05' },
  ],
  penetrationTests: [
    { id: 1, asset: 'Server-002', result: 'Fail', tested: '2025-07-15' },
  ],
};

function ComplianceDashboard() {
  return (
    <Grid container spacing={2}>
      {/* Title and Date/Time */}
      <Grid item xs={12}>
        <Typography variant="h4" align="center">Compliance Report Dashboard</Typography>
        <Typography align="center">{new Date().toLocaleString()}</Typography>
      </Grid>

      {/* Monthly Compliance Chart/Table */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6">Last 6 Months Compliance</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Month</TableCell>
                  <TableCell>Compliant Assets</TableCell>
                  <TableCell>Non-Compliant Assets</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockData.compliance.map((row) => (
                  <TableRow key={row.month}>
                    <TableCell>{row.month}</TableCell>
                    <TableCell>{row.compliant}</TableCell>
                    <TableCell>{row.nonCompliant}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Grid>

      {/* Asset Details */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6">Asset Details</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Owner</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Last Scan</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockData.assets.map((asset) => (
                  <TableRow key={asset.id}>
                    <TableCell>{asset.id}</TableCell>
                    <TableCell>{asset.name}</TableCell>
                    <TableCell>{asset.owner}</TableCell>
                    <TableCell>{asset.status}</TableCell>
                    <TableCell>{asset.lastScan}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Grid>

      {/* User Details & Productivity */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6">User Details / Engineer Productivity</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Productivity</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockData.users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.role}</TableCell>
                    <TableCell>{user.productivity}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Grid>

      {/* Vulnerabilities Scan */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6">Vulnerabilities Scan</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Asset</TableCell>
                  <TableCell>Issue</TableCell>
                  <TableCell>Severity</TableCell>
                  <TableCell>Date Found</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockData.vulnerabilities.map((vuln) => (
                  <TableRow key={vuln.id}>
                    <TableCell>{vuln.asset}</TableCell>
                    <TableCell>{vuln.issue}</TableCell>
                    <TableCell>{vuln.severity}</TableCell>
                    <TableCell>{vuln.found}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Grid>

      {/* Penetration Test */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6">Penetration Test Results</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Asset</TableCell>
                  <TableCell>Result</TableCell>
                  <TableCell>Date Tested</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockData.penetrationTests.map((pt) => (
                  <TableRow key={pt.id}>
                    <TableCell>{pt.asset}</TableCell>
                    <TableCell>{pt.result}</TableCell>
                    <TableCell>{pt.tested}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Grid>

      {/* Download Report Button */}
      <Grid item xs={12}>
        <Button variant="contained" color="primary" fullWidth>
          Download Monthly Compliance Report
        </Button>
      </Grid>
    </Grid>
  );
}

export default ComplianceDashboard;