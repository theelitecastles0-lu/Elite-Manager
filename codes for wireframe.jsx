import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CalendarDays, Users, BarChart3, Briefcase, FileText, Smartphone } from "lucide-react";

export default function EliteManagerMobile() {
  const [tab, setTab] = useState("dashboard");
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const candidates = [
    { name: "Jane Doe", match: 92, skills: ["Sales", "CRM", "Negotiation"], summary: "5 years experience in enterprise sales." },
    { name: "Michael Smith", match: 88, skills: ["Marketing", "Analytics"], summary: "Strong background in digital marketing and analytics." },
    { name: "Emily Johnson", match: 85, skills: ["Customer Support", "Leadership"], summary: "Led teams of 10+ in customer support roles." }
  ];

  const employees = [
    { name: "John Carter", role: "Engineer", risk: "Low", engagement: 85 },
    { name: "Sarah Lee", role: "Designer", risk: "Medium", engagement: 65 },
    { name: "Mark Brown", role: "Sales", risk: "High", engagement: 40 }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4 max-w-md mx-auto">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold">Elite Manager</h1>
        <Smartphone className="text-gray-600" />
      </header>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="grid grid-cols-5 gap-1 mb-4">
          <TabsTrigger value="dashboard">Dash</TabsTrigger>
          <TabsTrigger value="hiring">Hire</TabsTrigger>
          <TabsTrigger value="workforce">Shift</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="retention">Staff</TabsTrigger>
        </TabsList>

        {/* Dashboard */}
        <TabsContent value="dashboard">
          <div className="space-y-2">
            <Card>
              <CardContent className="p-3 flex justify-between">
                <Briefcase className="text-blue-500" />
                <div>3 Candidates Shortlisted</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 flex justify-between">
                <CalendarDays className="text-green-500" />
                <div>2 Shift Gaps Detected</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 flex justify-between">
                <Users className="text-purple-500" />
                <div>1 High Risk Employee</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 flex justify-between">
                <BarChart3 className="text-orange-500" />
                <div>View KPIs & Reports</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Hiring */}
        <TabsContent value="hiring">
          {!selectedCandidate ? (
            <div className="space-y-2">
              {candidates.map((c) => (
                <Card key={c.name}>
                  <CardContent className="p-3 flex justify-between">
                    <div>{c.name} - {c.match}%</div>
                    <Button size="sm" onClick={() => setSelectedCandidate(c)}>View</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-3 space-y-2">
                <h2 className="font-bold text-lg">{selectedCandidate.name}</h2>
                <div>Match: {selectedCandidate.match}%</div>
                <div>{selectedCandidate.summary}</div>
                <div>Skills: {selectedCandidate.skills.join(', ')}</div>
                <div className="flex gap-2">
                  <Button size="sm">Schedule Interview</Button>
                  <Button size="sm" variant="outline" onClick={() => setSelectedCandidate(null)}>Back</Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Workforce */}
        <TabsContent value="workforce">
          <Card>
            <CardContent className="p-3">
              <h2 className="font-bold mb-2">Shift Planner</h2>
              <ul className="space-y-1">
                <li>✔️ John – Morning Shift (Mon-Fri)</li>
                <li>✔️ Sarah – Evening Shift (Tue-Sat)</li>
                <li>⚠️ Missing Staff – Thursday Night</li>
              </ul>
              <Button className="mt-2" size="sm">Optimize Schedule</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics */}
        <TabsContent value="analytics">
          <Card>
            <CardContent className="p-3 space-y-1">
              <h2 className="font-bold mb-2">Analytics</h2>
              <div>Turnover Prediction: 8%</div>
              <div>Top Performer: Jane Doe</div>
              <div>Hiring Efficiency: Avg. 12 days</div>
              <Button className="mt-2" size="sm">Export Report</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Retention */}
        <TabsContent value="retention">
          {!selectedEmployee ? (
            <div className="space-y-2">
              {employees.map((e) => (
                <Card key={e.name}>
                  <CardContent className="p-3 flex justify-between">
                    <div>{e.name} – {e.role} (Risk: {e.risk})</div>
                    <Button size="sm" onClick={() => setSelectedEmployee(e)}>Profile</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-3 space-y-1">
                <h2 className="font-bold text-lg">{selectedEmployee.name}</h2>
                <div>Role: {selectedEmployee.role}</div>
                <div>Engagement: {selectedEmployee.engagement}%</div>
                <div>Churn Risk: {selectedEmployee.risk}</div>
                <div>AI Suggestion: {selectedEmployee.risk === "High" ? "Schedule a one-on-one and offer training opportunities." : "Continue regular check-ins and reward performance."}</div>
                <Button size="sm" variant="outline" onClick={() => setSelectedEmployee(null)}>Back</Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
