import React, { useState, useEffect } from "react";
import {
  List,
  Detail,
  Form,
  Grid,
  Action,
  ActionPanel,
  Color,
  Graph,
  BarChart,
  Row,
  Icon,
  showToast,
  Toast,
  LocalStorage,
  Keyboard,
} from "@raycast/api";
import { useNavigation } from "termcast/src/internal/navigation";

// ─── Main Menu ──────────────────────────────────────────────────────────────

const demos = [
  {
    id: "system-monitor",
    title: "System Monitor",
    subtitle: "Live CPU, memory & disk graphs",
    icon: Icon.Monitor,
    section: "Data Visualization",
  },
  {
    id: "stock-dashboard",
    title: "Stock Dashboard",
    subtitle: "Multi-series charts with price history",
    icon: Icon.LineChart,
    section: "Data Visualization",
  },
  {
    id: "budget-tracker",
    title: "Budget Tracker",
    subtitle: "Bar charts, breakdowns & savings goals",
    icon: Icon.BankNote,
    section: "Data Visualization",
  },
  {
    id: "weather-station",
    title: "Weather Station",
    subtitle: "Side-by-side temperature & humidity",
    icon: Icon.Cloud,
    section: "Data Visualization",
  },
  {
    id: "project-manager",
    title: "Project Manager",
    subtitle: "Lists, sections, search & detail panels",
    icon: Icon.Clipboard,
    section: "Interactive Components",
  },
  {
    id: "contact-form",
    title: "Contact Form",
    subtitle: "Forms with text, dropdowns, checkboxes & dates",
    icon: Icon.Envelope,
    section: "Interactive Components",
  },
  {
    id: "todo-app",
    title: "Todo App",
    subtitle: "Persistent storage with LocalStorage API",
    icon: Icon.CheckCircle,
    section: "Interactive Components",
  },
  {
    id: "markdown-viewer",
    title: "Markdown Viewer",
    subtitle: "Rich markdown rendering with metadata",
    icon: Icon.Document,
    section: "Content Display",
  },
  {
    id: "color-palette",
    title: "Color Palette",
    subtitle: "All termcast colors & icons showcase",
    icon: Icon.EyeDropper,
    section: "Content Display",
  },
];

export default function Command() {
  const { push } = useNavigation();

  const sections = [...new Set(demos.map((d) => d.section))];

  function navigateTo(id: string) {
    switch (id) {
      case "system-monitor":
        push(<SystemMonitor />);
        break;
      case "stock-dashboard":
        push(<StockDashboard />);
        break;
      case "budget-tracker":
        push(<BudgetTracker />);
        break;
      case "weather-station":
        push(<WeatherStation />);
        break;
      case "project-manager":
        push(<ProjectManager />);
        break;
      case "contact-form":
        push(<ContactForm />);
        break;
      case "todo-app":
        push(<TodoApp />);
        break;
      case "markdown-viewer":
        push(<MarkdownViewer />);
        break;
      case "color-palette":
        push(<ColorPalette />);
        break;
    }
  }

  return (
    <List
      navigationTitle="Termcast Demo"
      searchBarPlaceholder="Search demos..."
    >
      {sections.map((section) => (
        <List.Section key={section} title={section}>
          {demos
            .filter((d) => d.section === section)
            .map((demo) => (
              <List.Item
                key={demo.id}
                icon={demo.icon}
                title={demo.title}
                subtitle={demo.subtitle}
                actions={
                  <ActionPanel>
                    <Action
                      title="Open Demo"
                      icon={Icon.ArrowRight}
                      onAction={() => navigateTo(demo.id)}
                    />
                  </ActionPanel>
                }
              />
            ))}
        </List.Section>
      ))}
    </List>
  );
}

// ─── System Monitor ─────────────────────────────────────────────────────────

function generateData(
  count: number,
  min: number,
  max: number,
  trend: "up" | "down" | "wave" = "wave"
): number[] {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    let base: number;
    if (trend === "up") base = min + (max - min) * t;
    else if (trend === "down") base = max - (max - min) * t;
    else base = (min + max) / 2 + ((max - min) / 3) * Math.sin(t * Math.PI * 3);
    const noise = (Math.sin(i * 2.7) + Math.cos(i * 1.3)) * ((max - min) * 0.08);
    return Math.max(min, Math.min(max, Math.round((base + noise) * 10) / 10));
  });
}

function SystemMonitor(): any {
  const cpuData = generateData(20, 10, 95, "wave");
  const memData = generateData(20, 40, 88, "up");
  const netIn = generateData(20, 5, 120, "wave");
  const netOut = generateData(20, 2, 60, "wave");
  const diskRead = generateData(20, 10, 300, "wave");
  const diskWrite = generateData(20, 5, 150, "wave");
  const hourLabels = ["0h", "6h", "12h", "18h", "24h"];

  return (
    <Detail
      navigationTitle="System Monitor"
      markdown={[
        "# System Monitor",
        "",
        "Real-time system metrics rendered with braille character graphs.",
        "",
        "| Metric | Current | Peak |",
        "|--------|---------|------|",
        `| CPU | ${cpuData[cpuData.length - 1]}% | ${Math.max(...cpuData)}% |`,
        `| Memory | ${memData[memData.length - 1]}% | ${Math.max(...memData)}% |`,
        `| Net In | ${netIn[netIn.length - 1]} MB/s | ${Math.max(...netIn)} MB/s |`,
        `| Net Out | ${netOut[netOut.length - 1]} MB/s | ${Math.max(...netOut)} MB/s |`,
      ].join("\n")}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="CPU Usage" text={{ value: `${cpuData[cpuData.length - 1]}%`, color: Color.Blue }} />
          <Graph height={8} xLabels={hourLabels} yRange={[0, 100]} yTicks={3} yFormat={(v) => `${v.toFixed(0)}%`}>
            <Graph.Line data={cpuData} color={Color.Blue} title="CPU" />
          </Graph>

          <Detail.Metadata.Separator />
          <Detail.Metadata.Label title="Memory" text={{ value: `${memData[memData.length - 1]}%`, color: Color.Green }} />
          <Graph height={8} xLabels={hourLabels} yRange={[0, 100]} yTicks={3} variant="area" yFormat={(v) => `${v.toFixed(0)}%`}>
            <Graph.Line data={memData} color={Color.Green} title="RAM" />
          </Graph>

          <Detail.Metadata.Separator />
          <Detail.Metadata.Label title="Network I/O" />
          <Row gap={1}>
            <Graph height={6} xLabels={hourLabels} yTicks={3} variant="filled" yFormat={(v) => `${v.toFixed(0)}`}>
              <Graph.Line data={netIn} color={Color.Orange} title="In" />
            </Graph>
            <Graph height={6} xLabels={hourLabels} yTicks={3} variant="filled" yFormat={(v) => `${v.toFixed(0)}`}>
              <Graph.Line data={netOut} color={Color.Purple} title="Out" />
            </Graph>
          </Row>

          <Detail.Metadata.Separator />
          <Detail.Metadata.Label title="Disk I/O" />
          <Graph height={6} xLabels={hourLabels} yTicks={3} yFormat={(v) => `${v.toFixed(0)}`}>
            <Graph.Line data={diskRead} color={Color.Orange} title="Read" />
            <Graph.Line data={diskWrite} color={Color.Magenta} title="Write" />
          </Graph>
        </Detail.Metadata>
      }
    />
  );
}

// ─── Stock Dashboard ────────────────────────────────────────────────────────

interface Stock {
  symbol: string;
  name: string;
  prices: number[];
  sma: number[];
  change: number;
  volume: string;
}

function computeSma(data: number[], window: number): number[] {
  return data.map((_, i) => {
    if (i < window - 1) return data[i]!;
    const slice = data.slice(i - window + 1, i + 1);
    return slice.reduce((a, b) => a + b, 0) / window;
  });
}

const stockPrices: Record<string, number[]> = {
  AAPL: [185, 188, 183, 190, 195, 192, 198, 201, 197, 205, 210, 208, 215, 218, 212, 220, 225, 222, 228, 232],
  GOOGL: [140, 142, 138, 145, 148, 146, 150, 153, 149, 155, 158, 156, 160, 163, 158, 165, 168, 166, 170, 174],
  MSFT: [380, 385, 378, 392, 398, 395, 402, 408, 400, 412, 418, 415, 422, 428, 420, 432, 438, 435, 442, 448],
  TSLA: [250, 262, 245, 270, 258, 280, 265, 290, 275, 295, 285, 302, 292, 310, 298, 315, 305, 322, 312, 328],
};

const stocks: Stock[] = Object.entries(stockPrices).map(([symbol, prices]) => ({
  symbol,
  name: { AAPL: "Apple Inc.", GOOGL: "Alphabet Inc.", MSFT: "Microsoft Corp.", TSLA: "Tesla Inc." }[symbol]!,
  prices,
  sma: computeSma(prices, 5),
  change: Math.round(((prices[prices.length - 1]! - prices[0]!) / prices[0]!) * 10000) / 100,
  volume: ["$48.2M", "$32.1M", "$55.8M", "$41.5M"][Object.keys(stockPrices).indexOf(symbol)]!,
}));

const dayLabels = ["Day 1", "Day 5", "Day 10", "Day 15", "Day 20"];

function StockDashboard(): any {
  return (
    <List navigationTitle="Stock Dashboard" searchBarPlaceholder="Search stocks..." isShowingDetail={true}>
      {stocks.map((stock) => (
        <List.Item
          key={stock.symbol}
          title={stock.symbol}
          subtitle={stock.name}
          accessories={[
            {
              text: {
                value: `${stock.change > 0 ? "+" : ""}${stock.change}%`,
                color: stock.change >= 0 ? Color.Green : Color.Red,
              },
            },
          ]}
          detail={
            <List.Item.Detail
              metadata={
                <List.Item.Detail.Metadata>
                  <Graph height={10} xLabels={dayLabels} yTicks={5} yFormat={(v) => `$${v.toFixed(0)}`}>
                    <Graph.Line data={stock.prices} color={Color.Orange} title="Price" />
                    <Graph.Line data={stock.sma} color={Color.Blue} title="SMA(5)" />
                  </Graph>
                  <List.Item.Detail.Metadata.Separator />
                  <List.Item.Detail.Metadata.Label title="Current" text={`$${stock.prices[stock.prices.length - 1]}`} />
                  <List.Item.Detail.Metadata.Label
                    title="Change"
                    text={{
                      value: `${stock.change > 0 ? "+" : ""}${stock.change}%`,
                      color: stock.change >= 0 ? Color.Green : Color.Red,
                    }}
                  />
                  <List.Item.Detail.Metadata.Label title="High" text={`$${Math.max(...stock.prices)}`} />
                  <List.Item.Detail.Metadata.Label title="Low" text={`$${Math.min(...stock.prices)}`} />
                  <List.Item.Detail.Metadata.Label title="Volume" text={stock.volume} />
                </List.Item.Detail.Metadata>
              }
            />
          }
          actions={
            <ActionPanel>
              <Action
                title="View Full Detail"
                onAction={async () => {
                  await showToast({ style: Toast.Style.Success, title: `Viewing ${stock.symbol}` });
                }}
              />
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
}

// ─── Budget Tracker ─────────────────────────────────────────────────────────

interface BudgetCategory {
  title: string;
  subtitle: string;
  segments: { value: number; label: string; color?: Color.ColorLike }[];
  meta: { title: string; text: string; color?: Color.ColorLike }[];
  trend?: number[];
}

const budgetItems: BudgetCategory[] = [
  {
    title: "Monthly Overview",
    subtitle: "Housing / Food / Transport / Entertainment / Savings",
    segments: [
      { value: 1800, label: "Housing", color: Color.Red },
      { value: 650, label: "Food", color: Color.Orange },
      { value: 400, label: "Transport", color: Color.Yellow },
      { value: 350, label: "Entertainment", color: Color.Blue },
      { value: 800, label: "Savings", color: Color.Green },
    ],
    meta: [
      { title: "Total", text: "$4,000" },
      { title: "Savings Rate", text: "20%", color: Color.Green },
    ],
    trend: [3200, 3400, 3500, 3600, 3800, 3700, 3900, 4000, 3850, 4100, 4000, 4200],
  },
  {
    title: "Savings Goals",
    subtitle: "Emergency Fund / Vacation / New Car",
    segments: [
      { value: 8500, label: "Emergency Fund" },
      { value: 3200, label: "Vacation" },
      { value: 5800, label: "New Car" },
    ],
    meta: [
      { title: "Total Saved", text: "$17,500" },
      { title: "Goal", text: "$30,000", color: Color.Blue },
      { title: "Progress", text: "58%", color: Color.Yellow },
    ],
  },
  {
    title: "Investment Portfolio",
    subtitle: "Stocks / Bonds / Crypto / Cash",
    segments: [
      { value: 45000, label: "Stocks", color: Color.Green },
      { value: 20000, label: "Bonds", color: Color.Blue },
      { value: 8000, label: "Crypto", color: Color.Orange },
      { value: 7000, label: "Cash", color: Color.SecondaryText },
    ],
    meta: [
      { title: "Total", text: "$80,000" },
      { title: "Risk", text: "Moderate", color: Color.Yellow },
      { title: "YTD Return", text: "+12.4%", color: Color.Green },
    ],
    trend: [68000, 70000, 72000, 69000, 74000, 76000, 73000, 78000, 75000, 80000, 77000, 80000],
  },
];

function BudgetTracker(): any {
  const { push } = useNavigation();
  const monthLabels = ["Jan", "Apr", "Jul", "Oct", "Dec"];

  return (
    <List navigationTitle="Budget Tracker" isShowingDetail={true}>
      {budgetItems.map((item) => (
        <List.Item
          key={item.title}
          title={item.title}
          subtitle={item.subtitle}
          detail={
            <List.Item.Detail
              metadata={
                <List.Item.Detail.Metadata>
                  <BarChart height={1}>
                    {item.segments.map((seg, i) => (
                      <BarChart.Segment key={i} value={seg.value} label={seg.label} color={seg.color} />
                    ))}
                  </BarChart>
                  <List.Item.Detail.Metadata.Separator />
                  {item.meta.map((m) => (
                    <List.Item.Detail.Metadata.Label
                      key={m.title}
                      title={m.title}
                      text={m.color ? { value: m.text, color: m.color } : m.text}
                    />
                  ))}
                  {item.trend && (
                    <>
                      <List.Item.Detail.Metadata.Separator />
                      <Graph height={6} xLabels={monthLabels} yTicks={3} variant="area" yFormat={(v) => `$${(v / 1000).toFixed(0)}k`}>
                        <Graph.Line data={item.trend} color={Color.Green} />
                      </Graph>
                    </>
                  )}
                </List.Item.Detail.Metadata>
              }
            />
          }
          actions={
            <ActionPanel>
              <Action
                title="View Details"
                onAction={async () => {
                  await showToast({ style: Toast.Style.Success, title: item.title });
                }}
              />
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
}

// ─── Weather Station ────────────────────────────────────────────────────────

function WeatherStation(): any {
  const temperature = [8, 7, 6, 8, 12, 16, 20, 23, 25, 27, 28, 27, 25, 22, 19, 16, 13, 11, 9, 8];
  const humidity = [85, 87, 88, 84, 75, 65, 55, 48, 42, 38, 35, 40, 48, 58, 65, 72, 78, 82, 85, 87];
  const pressure = [1013, 1014, 1015, 1016, 1015, 1014, 1012, 1010, 1008, 1006, 1005, 1006, 1008, 1010, 1012, 1013, 1014, 1015, 1016, 1015];
  const windSpeed = [5, 8, 12, 15, 18, 22, 20, 16, 12, 8, 5, 8, 14, 18, 22, 25, 20, 15, 10, 6];
  const hourLabels = ["00:00", "06:00", "12:00", "18:00", "24:00"];

  return (
    <Detail
      navigationTitle="Weather Station"
      markdown={[
        "# Weather Station",
        "",
        "24-hour weather data with temperature, humidity, pressure and wind.",
        "",
        "Temperature and humidity are **inversely correlated** — as the sun heats the air,",
        "relative humidity drops. Wind speed picks up in the afternoon.",
        "",
        `| Metric | Current | Min | Max |`,
        `|--------|---------|-----|-----|`,
        `| Temp | ${temperature[temperature.length - 1]}°C | ${Math.min(...temperature)}°C | ${Math.max(...temperature)}°C |`,
        `| Humidity | ${humidity[humidity.length - 1]}% | ${Math.min(...humidity)}% | ${Math.max(...humidity)}% |`,
        `| Pressure | ${pressure[pressure.length - 1]} hPa | ${Math.min(...pressure)} hPa | ${Math.max(...pressure)} hPa |`,
        `| Wind | ${windSpeed[windSpeed.length - 1]} km/h | ${Math.min(...windSpeed)} km/h | ${Math.max(...windSpeed)} km/h |`,
      ].join("\n")}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="Temperature & Humidity" />
          <Row gap={1}>
            <Graph height={8} xLabels={hourLabels} yRange={[0, 35]} yTicks={4} variant="area" yFormat={(v) => `${v.toFixed(0)}°`}>
              <Graph.Line data={temperature} color={Color.Red} title="Temp" />
            </Graph>
            <Graph height={8} xLabels={hourLabels} yRange={[30, 100]} yTicks={4} variant="area" yFormat={(v) => `${v.toFixed(0)}%`}>
              <Graph.Line data={humidity} color={Color.Blue} title="Humidity" />
            </Graph>
          </Row>
          <Detail.Metadata.Separator />
          <Detail.Metadata.Label title="Pressure" text={{ value: `${pressure[pressure.length - 1]} hPa`, color: Color.Green }} />
          <Graph height={6} xLabels={hourLabels} yTicks={3} yFormat={(v) => `${v.toFixed(0)}`}>
            <Graph.Line data={pressure} color={Color.Green} title="hPa" />
          </Graph>
          <Detail.Metadata.Separator />
          <Detail.Metadata.Label title="Wind Speed" text={{ value: `${windSpeed[windSpeed.length - 1]} km/h`, color: Color.Orange }} />
          <Graph height={6} xLabels={hourLabels} yTicks={3} variant="filled" yFormat={(v) => `${v.toFixed(0)}`}>
            <Graph.Line data={windSpeed} color={Color.Orange} title="Wind" />
          </Graph>
        </Detail.Metadata>
      }
    />
  );
}

// ─── Project Manager ────────────────────────────────────────────────────────

interface Project {
  id: string;
  name: string;
  status: string;
  priority: string;
  description: string;
  team: string;
  progress: number;
  tasks: number;
  completed: number;
}

const projects: Project[] = [
  { id: "1", name: "Website Redesign", status: "In Progress", priority: "High", description: "Complete overhaul of the company website with new branding", team: "Design", progress: 65, tasks: 24, completed: 16 },
  { id: "2", name: "API v3 Migration", status: "In Progress", priority: "Critical", description: "Migrate all endpoints from v2 to v3 with backwards compatibility", team: "Backend", progress: 40, tasks: 18, completed: 7 },
  { id: "3", name: "Mobile App Launch", status: "Planning", priority: "High", description: "Launch iOS and Android apps with core features", team: "Mobile", progress: 15, tasks: 32, completed: 5 },
  { id: "4", name: "CI/CD Pipeline", status: "Done", priority: "Medium", description: "Set up automated testing and deployment pipeline", team: "DevOps", progress: 100, tasks: 12, completed: 12 },
  { id: "5", name: "Data Analytics Dashboard", status: "In Progress", priority: "Medium", description: "Build real-time analytics dashboard for business metrics", team: "Frontend", progress: 78, tasks: 15, completed: 12 },
  { id: "6", name: "Security Audit", status: "In Progress", priority: "Critical", description: "Comprehensive security review of all production systems", team: "Security", progress: 55, tasks: 20, completed: 11 },
  { id: "7", name: "User Onboarding", status: "Planning", priority: "Low", description: "Improve user onboarding flow with interactive tutorials", team: "Product", progress: 10, tasks: 8, completed: 1 },
  { id: "8", name: "Performance Optimization", status: "Done", priority: "Medium", description: "Reduce page load times by 50% across the platform", team: "Backend", progress: 100, tasks: 10, completed: 10 },
];

function statusColor(status: string): Color.ColorLike {
  if (status === "Done") return Color.Green;
  if (status === "In Progress") return Color.Blue;
  return Color.Yellow;
}

function priorityColor(priority: string): Color.ColorLike {
  if (priority === "Critical") return Color.Red;
  if (priority === "High") return Color.Orange;
  if (priority === "Medium") return Color.Yellow;
  return Color.SecondaryText;
}

function ProjectManager(): any {
  const { push } = useNavigation();
  const statuses = ["In Progress", "Planning", "Done"];

  return (
    <List navigationTitle="Project Manager" searchBarPlaceholder="Search projects..." isShowingDetail={true}>
      {statuses.map((status) => (
        <List.Section key={status} title={status}>
          {projects
            .filter((p) => p.status === status)
            .map((project) => (
              <List.Item
                key={project.id}
                title={project.name}
                subtitle={project.team}
                accessories={[
                  { text: { value: project.priority, color: priorityColor(project.priority) } },
                ]}
                detail={
                  <List.Item.Detail
                    markdown={[
                      `## ${project.name}`,
                      "",
                      project.description,
                      "",
                      `**Team:** ${project.team}  `,
                      `**Tasks:** ${project.completed}/${project.tasks} completed`,
                    ].join("\n")}
                    metadata={
                      <List.Item.Detail.Metadata>
                        <BarChart height={1}>
                          <BarChart.Segment value={project.progress} label="Done" color={Color.Green} />
                          <BarChart.Segment value={100 - project.progress} label="Remaining" color={Color.SecondaryText} />
                        </BarChart>
                        <List.Item.Detail.Metadata.Separator />
                        <List.Item.Detail.Metadata.Label
                          title="Status"
                          text={{ value: project.status, color: statusColor(project.status) }}
                        />
                        <List.Item.Detail.Metadata.Label
                          title="Priority"
                          text={{ value: project.priority, color: priorityColor(project.priority) }}
                        />
                        <List.Item.Detail.Metadata.Label title="Progress" text={`${project.progress}%`} />
                        <List.Item.Detail.Metadata.Label title="Tasks" text={`${project.completed}/${project.tasks}`} />
                      </List.Item.Detail.Metadata>
                    }
                  />
                }
                actions={
                  <ActionPanel>
                    <Action
                      title="View Project"
                      onAction={async () => {
                        await showToast({ style: Toast.Style.Success, title: project.name, message: `${project.progress}% complete` });
                      }}
                    />
                  </ActionPanel>
                }
              />
            ))}
        </List.Section>
      ))}
    </List>
  );
}

// ─── Contact Form ───────────────────────────────────────────────────────────

function ContactForm(): any {
  return (
    <Form
      navigationTitle="Contact Form"
      actions={
        <ActionPanel>
          <Action.SubmitForm
            title="Submit"
            onSubmit={async (values: Record<string, unknown>) => {
              await showToast({
                style: Toast.Style.Success,
                title: "Form Submitted!",
                message: `Thanks, ${values.name || "friend"}!`,
              });
            }}
          />
        </ActionPanel>
      }
    >
      <Form.Description text="Fill out this contact form to see termcast's form capabilities." />
      <Form.TextField id="name" title="Full Name" placeholder="John Doe" />
      <Form.TextField id="email" title="Email" placeholder="john@example.com" />
      <Form.PasswordField id="secret" title="Secret Code" placeholder="Enter a secret..." />
      <Form.Separator />
      <Form.Dropdown id="department" title="Department" defaultValue="engineering">
        <Form.Dropdown.Item value="engineering" title="Engineering" />
        <Form.Dropdown.Item value="design" title="Design" />
        <Form.Dropdown.Item value="marketing" title="Marketing" />
        <Form.Dropdown.Item value="sales" title="Sales" />
        <Form.Dropdown.Item value="support" title="Support" />
      </Form.Dropdown>
      <Form.Dropdown id="priority" title="Priority" defaultValue="medium">
        <Form.Dropdown.Item value="low" title="Low" />
        <Form.Dropdown.Item value="medium" title="Medium" />
        <Form.Dropdown.Item value="high" title="High" />
        <Form.Dropdown.Item value="critical" title="Critical" />
      </Form.Dropdown>
      <Form.Separator />
      <Form.TextArea id="message" title="Message" placeholder="Describe your request in detail..." />
      <Form.Checkbox id="urgent" title="Options" label="Mark as urgent" defaultValue={false} />
      <Form.Checkbox id="newsletter" title="" label="Subscribe to newsletter" defaultValue={true} />
      <Form.DatePicker id="followup" title="Follow-up Date" type={Form.DatePicker.Type.Date} />
    </Form>
  );
}

// ─── Todo App (with LocalStorage) ───────────────────────────────────────────

interface TodoItem {
  id: string;
  text: string;
  done: boolean;
  createdAt: string;
}

function TodoApp(): any {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { push } = useNavigation();

  useEffect(() => {
    (async () => {
      const stored = await LocalStorage.getItem<string>("todos");
      if (stored) {
        try {
          setTodos(JSON.parse(stored));
        } catch {}
      }
      setIsLoading(false);
    })();
  }, []);

  async function saveTodos(updated: TodoItem[]) {
    setTodos(updated);
    await LocalStorage.setItem("todos", JSON.stringify(updated));
  }

  async function toggleTodo(id: string) {
    const updated = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    await saveTodos(updated);
    const todo = updated.find((t) => t.id === id);
    await showToast({
      style: Toast.Style.Success,
      title: todo?.done ? "Completed!" : "Reopened",
      message: todo?.text,
    });
  }

  async function deleteTodo(id: string) {
    const updated = todos.filter((t) => t.id !== id);
    await saveTodos(updated);
    await showToast({ style: Toast.Style.Success, title: "Deleted" });
  }

  const pending = todos.filter((t) => !t.done);
  const completed = todos.filter((t) => t.done);

  return (
    <List navigationTitle="Todo App" searchBarPlaceholder="Search todos..." isLoading={isLoading}>
      <List.Section title={`Pending (${pending.length})`}>
        {pending.map((todo) => (
          <List.Item
            key={todo.id}
            icon={Icon.Circle}
            title={todo.text}
            subtitle={todo.createdAt}
            actions={
              <ActionPanel>
                <Action title="Toggle Done" icon={Icon.Checkmark} onAction={() => toggleTodo(todo.id)} />
                <Action title="Delete" icon={Icon.Trash} onAction={() => deleteTodo(todo.id)} />
              </ActionPanel>
            }
          />
        ))}
      </List.Section>
      <List.Section title={`Completed (${completed.length})`}>
        {completed.map((todo) => (
          <List.Item
            key={todo.id}
            icon={Icon.CheckCircle}
            title={todo.text}
            subtitle={todo.createdAt}
            actions={
              <ActionPanel>
                <Action title="Reopen" icon={Icon.Circle} onAction={() => toggleTodo(todo.id)} />
                <Action title="Delete" icon={Icon.Trash} onAction={() => deleteTodo(todo.id)} />
              </ActionPanel>
            }
          />
        ))}
      </List.Section>
      <List.Section title="Actions">
        <List.Item
          icon={Icon.Plus}
          title="Add New Todo"
          actions={
            <ActionPanel>
              <Action
                title="Add Todo"
                onAction={() => {
                  push(
                    <AddTodoForm
                      onAdd={async (text: string) => {
                        const newTodo: TodoItem = {
                          id: Date.now().toString(),
                          text,
                          done: false,
                          createdAt: new Date().toLocaleDateString(),
                        };
                        await saveTodos([...todos, newTodo]);
                      }}
                    />
                  );
                }}
              />
            </ActionPanel>
          }
        />
      </List.Section>
    </List>
  );
}

function AddTodoForm({ onAdd }: { onAdd: (text: string) => Promise<void> }): any {
  const { pop } = useNavigation();

  return (
    <Form
      navigationTitle="Add Todo"
      actions={
        <ActionPanel>
          <Action.SubmitForm
            title="Add"
            onSubmit={async (values: Record<string, unknown>) => {
              if (values.text) {
                await onAdd(values.text as string);
                await showToast({ style: Toast.Style.Success, title: "Added!", message: values.text as string });
                pop();
              }
            }}
          />
        </ActionPanel>
      }
    >
      <Form.TextField id="text" title="Todo" placeholder="What needs to be done?" />
    </Form>
  );
}

// ─── Markdown Viewer ────────────────────────────────────────────────────────

function MarkdownViewer(): any {
  const markdown = [
    "# Termcast Markdown Rendering",
    "",
    "Termcast supports **rich markdown** rendering right in your terminal.",
    "",
    "## Text Formatting",
    "",
    "- **Bold text** for emphasis",
    "- *Italic text* for subtle emphasis",
    "- `inline code` for code references",
    "- ~~Strikethrough~~ for deletions",
    "",
    "## Code Blocks",
    "",
    "```typescript",
    'import { List, Detail, Graph } from "@raycast/api";',
    "",
    "export default function Command() {",
    '  return <List searchBarPlaceholder="Search...">{/* items */}</List>;',
    "}",
    "```",
    "",
    "## Tables",
    "",
    "| Feature | Status | Rating |",
    "|---------|--------|--------|",
    "| Lists | Stable | A+ |",
    "| Forms | Stable | A |",
    "| Graphs | Stable | A+ |",
    "| Charts | Stable | A |",
    "| Detail | Stable | A+ |",
    "",
    "## Lists",
    "",
    "1. First ordered item",
    "2. Second ordered item",
    "3. Third ordered item",
    "",
    "- Unordered item one",
    "- Unordered item two",
    "  - Nested item",
    "",
    "## Blockquotes",
    "",
    "> Termcast is Raycast for the terminal.",
    "> Build beautiful TUIs with React.",
    "",
    "---",
    "",
    "*Built with termcast — Raycast for the terminal.*",
  ].join("\n");

  return (
    <Detail
      navigationTitle="Markdown Viewer"
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="Engine" text="termcast" />
          <Detail.Metadata.Label title="Renderer" text="OpenTUI" />
          <Detail.Metadata.Separator />
          <Detail.Metadata.Label title="Features" text={{ value: "Full Markdown", color: Color.Green }} />
          <Detail.Metadata.Label title="Tables" text={{ value: "Supported", color: Color.Green }} />
          <Detail.Metadata.Label title="Code Blocks" text={{ value: "Syntax Highlighted", color: Color.Blue }} />
          <Detail.Metadata.Label title="Images" text={{ value: "Supported", color: Color.Green }} />
        </Detail.Metadata>
      }
    />
  );
}

// ─── Color Palette ──────────────────────────────────────────────────────────

function ColorPalette(): any {
  const colors: { name: string; color: Color.ColorLike }[] = [
    { name: "Red", color: Color.Red },
    { name: "Orange", color: Color.Orange },
    { name: "Yellow", color: Color.Yellow },
    { name: "Green", color: Color.Green },
    { name: "Blue", color: Color.Blue },
    { name: "Purple", color: Color.Purple },
    { name: "Magenta", color: Color.Magenta },
    { name: "Primary Text", color: Color.PrimaryText },
    { name: "Secondary Text", color: Color.SecondaryText },
  ];

  const iconList = [
    { name: "Star", icon: Icon.Star },
    { name: "Heart", icon: Icon.Heart },
    { name: "Gear", icon: Icon.Gear },
    { name: "Globe", icon: Icon.Globe },
    { name: "Lock", icon: Icon.Lock },
    { name: "Lightning", icon: Icon.Bolt },
    { name: "Code", icon: Icon.Code },
    { name: "Terminal", icon: Icon.Terminal },
    { name: "Person", icon: Icon.Person },
    { name: "Calendar", icon: Icon.Calendar },
    { name: "Clock", icon: Icon.Clock },
    { name: "Folder", icon: Icon.Folder },
    { name: "Document", icon: Icon.Document },
    { name: "Hammer", icon: Icon.Hammer },
    { name: "Bug", icon: Icon.Bug },
    { name: "Wand", icon: Icon.Wand },
  ];

  return (
    <List navigationTitle="Color Palette & Icons" searchBarPlaceholder="Search colors & icons...">
      <List.Section title="Colors">
        {colors.map((c) => (
          <List.Item
            key={c.name}
            title={c.name}
            accessories={[{ text: { value: "████████", color: c.color } }]}
            actions={
              <ActionPanel>
                <Action
                  title="Copy Color Name"
                  onAction={async () => {
                    await showToast({ style: Toast.Style.Success, title: "Copied", message: c.name });
                  }}
                />
              </ActionPanel>
            }
          />
        ))}
      </List.Section>
      <List.Section title="Icons">
        {iconList.map((item) => (
          <List.Item
            key={item.name}
            icon={item.icon}
            title={item.name}
            subtitle={`Icon.${item.name}`}
            actions={
              <ActionPanel>
                <Action
                  title="Copy Icon Name"
                  onAction={async () => {
                    await showToast({ style: Toast.Style.Success, title: "Copied", message: `Icon.${item.name}` });
                  }}
                />
              </ActionPanel>
            }
          />
        ))}
      </List.Section>
    </List>
  );
}
