import { useState, useEffect } from 'react';
import { Book, Moon, Sun, Menu, X, Dock, Tablet, Smartphone, Maximize2, Copy, RotateCcw, Shuffle, Keyboard, Table, ChevronDown, ExternalLink, Accessibility } from 'lucide-react';
import InputField from '@/components/InputField';
import DataTable, { Column } from '@/components/DataTable';
import { useTheme } from '@/components/ThemeProvider';
import { useMediaQuery } from '@/hooks/use-media-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

type Story = 'default' | 'variants' | 'sizes' | 'states' | 'interactive';
type Component = 'inputfield' | 'datatable';
type Viewport = 'desktop' | 'tablet' | 'mobile';

interface SampleData {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
}

const sampleTableData: SampleData[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor', status: 'Inactive' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'User', status: 'Active' },
];

const tableColumns: Column<SampleData>[] = [
  { key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
  { 
    key: 'status', 
    title: 'Status', 
    dataIndex: 'status', 
    sortable: true,
    render: (value: string) => (
      <Badge variant={value === 'Active' ? 'default' : 'secondary'}>
        {value}
      </Badge>
    )
  },
];

export default function Home() {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentComponent, setCurrentComponent] = useState<Component>('inputfield');
  const [currentStory, setCurrentStory] = useState<Story>('interactive');
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [expandedSections, setExpandedSections] = useState<Set<Component>>(new Set(['inputfield']));

  // Interactive demo state
  const [demoValue, setDemoValue] = useState('');
  const [demoVariant, setDemoVariant] = useState<'filled' | 'outlined' | 'ghost'>('outlined');
  const [demoSize, setDemoSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [demoDisabled, setDemoDisabled] = useState(false);
  const [demoInvalid, setDemoInvalid] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [demoClearButton, setDemoClearButton] = useState(false);
  const [demoPasswordToggle, setDemoPasswordToggle] = useState(false);
  const [demoLabel, setDemoLabel] = useState('Email Address');
  const [demoPlaceholder, setDemoPlaceholder] = useState('Enter your email address');
  const [demoHelperText, setDemoHelperText] = useState("We'll never share your email with anyone else.");

  // DataTable demo state
  const [tableLoading, setTableLoading] = useState(false);
  const [tableSelectable, setTableSelectable] = useState(true);
  const [selectedTableRows, setSelectedTableRows] = useState<SampleData[]>([]);

  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile]);

  const toggleSection = (section: Component) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const showStory = (component: Component, story: Story) => {
    setCurrentComponent(component);
    setCurrentStory(story);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const resetDemo = () => {
    setDemoValue('');
    setDemoVariant('outlined');
    setDemoSize('md');
    setDemoDisabled(false);
    setDemoInvalid(false);
    setDemoLoading(false);
    setDemoClearButton(false);
    setDemoPasswordToggle(false);
    setDemoLabel('Email Address');
    setDemoPlaceholder('Enter your email address');
    setDemoHelperText("We'll never share your email with anyone else.");
    
    toast({
      title: "Demo Reset",
      description: "All controls have been reset to their default values.",
    });
  };

  const randomizeDemo = () => {
    const variants: ('filled' | 'outlined' | 'ghost')[] = ['filled', 'outlined', 'ghost'];
    const sizes: ('sm' | 'md' | 'lg')[] = ['sm', 'md', 'lg'];
    
    setDemoVariant(variants[Math.floor(Math.random() * variants.length)]);
    setDemoSize(sizes[Math.floor(Math.random() * sizes.length)]);
    setDemoDisabled(Math.random() > 0.7);
    setDemoInvalid(Math.random() > 0.7);
    setDemoLoading(Math.random() > 0.8);
    setDemoClearButton(Math.random() > 0.5);
    setDemoPasswordToggle(Math.random() > 0.5);
    
    toast({
      title: "Demo Randomized",
      description: "Random values have been applied to all controls.",
    });
  };

  const copyCode = () => {
    const code = generateCodeExample();
    navigator.clipboard.writeText(code).then(() => {
      toast({
        title: "Code Copied",
        description: "The code example has been copied to your clipboard.",
      });
    });
  };

  const generateCodeExample = () => {
    if (currentComponent === 'inputfield') {
      let code = `<InputField
  label="${demoLabel}"
  placeholder="${demoPlaceholder}"
  helperText="${demoHelperText}"
  variant="${demoVariant}"
  size="${demoSize}"
  value={value}
  onChange={handleChange}`;

      if (demoDisabled) code += `\n  disabled={true}`;
      if (demoInvalid) code += `\n  invalid={true}\n  errorMessage="Please enter a valid email address."`;
      if (demoLoading) code += `\n  loading={true}`;
      if (demoClearButton) code += `\n  showClearButton={true}`;
      if (demoPasswordToggle) code += `\n  showPasswordToggle={true}`;

      code += `\n/>`;
      return code;
    } else {
      return `<DataTable
  data={data}
  columns={columns}
  loading={${tableLoading}}
  selectable={${tableSelectable}}
  onRowSelect={handleRowSelect}
/>`;
    }
  };

  const renderInputFieldDemo = () => {
    switch (currentStory) {
      case 'default':
        return (
          <div className="space-y-6">
            <InputField
              label="Default Input"
              placeholder="Enter some text"
              helperText="This is a default input field."
              data-testid="default-input"
            />
          </div>
        );

      case 'variants':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InputField
                label="Filled"
                placeholder="Filled input"
                variant="filled"
                data-testid="filled-input"
              />
              <InputField
                label="Outlined"
                placeholder="Outlined input"
                variant="outlined"
                data-testid="outlined-input"
              />
              <InputField
                label="Ghost"
                placeholder="Ghost input"
                variant="ghost"
                data-testid="ghost-input"
              />
            </div>
          </div>
        );

      case 'sizes':
        return (
          <div className="space-y-6">
            <InputField
              label="Small"
              placeholder="Small input"
              size="sm"
              data-testid="small-input"
            />
            <InputField
              label="Medium"
              placeholder="Medium input"
              size="md"
              data-testid="medium-input"
            />
            <InputField
              label="Large"
              placeholder="Large input"
              size="lg"
              data-testid="large-input"
            />
          </div>
        );

      case 'states':
        return (
          <div className="space-y-6">
            <InputField
              label="Normal"
              placeholder="Normal state"
              data-testid="normal-input"
            />
            <InputField
              label="Disabled"
              placeholder="Disabled state"
              disabled
              data-testid="disabled-input"
            />
            <InputField
              label="Invalid"
              placeholder="Invalid state"
              value="invalid@"
              invalid
              errorMessage="Please enter a valid email address."
              data-testid="invalid-input"
            />
            <InputField
              label="Loading"
              placeholder="Loading state"
              loading
              data-testid="loading-input"
            />
          </div>
        );

      case 'interactive':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-8">
              <h3 className="text-lg font-semibold mb-4">Live Preview</h3>
              
              <InputField
                label={demoLabel}
                placeholder={demoPlaceholder}
                helperText={demoHelperText}
                errorMessage="Please enter a valid email address."
                value={demoValue}
                onChange={(e) => setDemoValue(e.target.value)}
                variant={demoVariant}
                size={demoSize}
                disabled={demoDisabled}
                invalid={demoInvalid}
                loading={demoLoading}
                showClearButton={demoClearButton}
                showPasswordToggle={demoPasswordToggle}
                type={demoPasswordToggle ? 'password' : 'text'}
                data-testid="demo-input"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputField
                  label="Filled"
                  placeholder="Filled input"
                  variant="filled"
                  data-testid="example-filled"
                />
                <InputField
                  label="Outlined"
                  placeholder="Outlined input"
                  variant="outlined"
                  data-testid="example-outlined"
                />
                <InputField
                  label="Ghost"
                  placeholder="Ghost input"
                  variant="ghost"
                  data-testid="example-ghost"
                />
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Sizes</h4>
                <div className="space-y-3">
                  <InputField placeholder="Small input" size="sm" data-testid="example-small" />
                  <InputField placeholder="Medium input" size="md" data-testid="example-medium" />
                  <InputField placeholder="Large input" size="lg" data-testid="example-large" />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Interactive Controls</h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Variant</Label>
                  <Select value={demoVariant} onValueChange={(value: 'filled' | 'outlined' | 'ghost') => setDemoVariant(value)}>
                    <SelectTrigger data-testid="variant-control">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="outlined">Outlined</SelectItem>
                      <SelectItem value="filled">Filled</SelectItem>
                      <SelectItem value="ghost">Ghost</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Size</Label>
                  <Select value={demoSize} onValueChange={(value: 'sm' | 'md' | 'lg') => setDemoSize(value)}>
                    <SelectTrigger data-testid="size-control">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sm">Small</SelectItem>
                      <SelectItem value="md">Medium</SelectItem>
                      <SelectItem value="lg">Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>States</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="disabled-control" 
                        checked={demoDisabled} 
                        onCheckedChange={setDemoDisabled}
                        data-testid="disabled-control"
                      />
                      <Label htmlFor="disabled-control">Disabled</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="invalid-control" 
                        checked={demoInvalid} 
                        onCheckedChange={setDemoInvalid}
                        data-testid="invalid-control"
                      />
                      <Label htmlFor="invalid-control">Invalid</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="loading-control" 
                        checked={demoLoading} 
                        onCheckedChange={setDemoLoading}
                        data-testid="loading-control"
                      />
                      <Label htmlFor="loading-control">Loading</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Features</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="clear-control" 
                        checked={demoClearButton} 
                        onCheckedChange={setDemoClearButton}
                        data-testid="clear-control"
                      />
                      <Label htmlFor="clear-control">Clear Button</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="password-control" 
                        checked={demoPasswordToggle} 
                        onCheckedChange={setDemoPasswordToggle}
                        data-testid="password-control"
                      />
                      <Label htmlFor="password-control">Password Toggle</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label>Label</Label>
                    <Input 
                      value={demoLabel} 
                      onChange={(e) => setDemoLabel(e.target.value)}
                      data-testid="label-control"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Placeholder</Label>
                    <Input 
                      value={demoPlaceholder} 
                      onChange={(e) => setDemoPlaceholder(e.target.value)}
                      data-testid="placeholder-control"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Helper Text</Label>
                    <Input 
                      value={demoHelperText} 
                      onChange={(e) => setDemoHelperText(e.target.value)}
                      data-testid="helper-control"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderDataTableDemo = () => {
    switch (currentStory) {
      case 'default':
        return (
          <DataTable
            data={sampleTableData}
            columns={tableColumns}
            data-testid="default-datatable"
          />
        );

      case 'sorting':
        return (
          <DataTable
            data={sampleTableData}
            columns={tableColumns.map(col => ({ ...col, sortable: true }))}
            data-testid="sorting-datatable"
          />
        );

      case 'selection':
        return (
          <DataTable
            data={sampleTableData}
            columns={tableColumns}
            selectable={true}
            onRowSelect={setSelectedTableRows}
            data-testid="selection-datatable"
          />
        );

      case 'loading':
        return (
          <DataTable
            data={[]}
            columns={tableColumns}
            loading={true}
            data-testid="loading-datatable"
          />
        );

      case 'interactive':
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="table-loading" 
                  checked={tableLoading} 
                  onCheckedChange={setTableLoading}
                  data-testid="table-loading-control"
                />
                <Label htmlFor="table-loading">Loading State</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="table-selectable" 
                  checked={tableSelectable} 
                  onCheckedChange={setTableSelectable}
                  data-testid="table-selectable-control"
                />
                <Label htmlFor="table-selectable">Selectable Rows</Label>
              </div>
            </div>
            
            {selectedTableRows.length > 0 && (
              <div className="p-3 bg-primary/10 rounded-lg">
                <p className="text-sm">
                  Selected {selectedTableRows.length} row(s): {selectedTableRows.map(row => row.name).join(', ')}
                </p>
              </div>
            )}

            <DataTable
              data={tableLoading ? [] : sampleTableData}
              columns={tableColumns}
              loading={tableLoading}
              selectable={tableSelectable}
              onRowSelect={setSelectedTableRows}
              data-testid="interactive-datatable"
            />
          </div>
        );

      default:
        return null;
    }
  };

  const renderContent = () => {
    const componentTitle = currentComponent === 'inputfield' ? 'InputField' : 'DataTable';
    const storyTitle = currentStory.charAt(0).toUpperCase() + currentStory.slice(1).replace(/([A-Z])/g, ' $1');
    
    return (
      <div className="max-w-6xl mx-auto">
        <Card className="overflow-hidden">
          <div className="border-b border-border p-6">
            <h2 className="text-2xl font-bold mb-2">{componentTitle} Component</h2>
            <p className="text-muted-foreground">
              {currentComponent === 'inputfield' 
                ? 'A flexible input component with validation states, multiple variants, and comprehensive theming support.'
                : 'A data table component with sorting, selection, and loading states.'
              }
            </p>
          </div>

          <CardContent className="p-8">
            {currentComponent === 'inputfield' ? renderInputFieldDemo() : renderDataTableDemo()}
          </CardContent>

          <div className="border-t border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Code Example</h3>
              <Button onClick={copyCode} size="sm" data-testid="copy-code-button">
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
            </div>
            <div className="bg-muted rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm font-mono text-foreground">
                <code>{generateCodeExample()}</code>
              </pre>
            </div>
          </div>
        </Card>
      </div>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-canvas-light dark:bg-canvas-dark">
      {/* Sidebar */}
      <div 
        className={`w-80 storybook-sidebar storybook-border border-r flex flex-col transition-all duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed lg:relative z-30 h-full`}
        data-testid="sidebar"
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b storybook-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 storybook-pink rounded-lg flex items-center justify-center">
                <Book className="text-white text-sm" />
              </div>
              <h1 className="text-lg font-semibold">Storybook</h1>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              data-testid="theme-toggle"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto p-4">
          <nav className="space-y-2">
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Components
            </div>
            
            {/* InputField Section */}
            <div className="space-y-1">
              <Button
                variant="ghost"
                className="w-full justify-between"
                onClick={() => toggleSection('inputfield')}
                data-testid="inputfield-section-toggle"
              >
                <div className="flex items-center space-x-3">
                  <Keyboard className="h-4 w-4" />
                  <span className="font-medium">InputField</span>
                </div>
                <ChevronDown 
                  className={`h-4 w-4 transform transition-transform ${
                    expandedSections.has('inputfield') ? 'rotate-180' : ''
                  }`} 
                />
              </Button>
              {expandedSections.has('inputfield') && (
                <div className="pl-7 space-y-1" data-testid="inputfield-stories">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-full justify-start ${
                      currentComponent === 'inputfield' && currentStory === 'default' ? 'bg-accent' : ''
                    }`}
                    onClick={() => showStory('inputfield', 'default')}
                    data-testid="inputfield-default-story"
                  >
                    Default
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-full justify-start ${
                      currentComponent === 'inputfield' && currentStory === 'variants' ? 'bg-accent' : ''
                    }`}
                    onClick={() => showStory('inputfield', 'variants')}
                    data-testid="inputfield-variants-story"
                  >
                    Variants
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-full justify-start ${
                      currentComponent === 'inputfield' && currentStory === 'sizes' ? 'bg-accent' : ''
                    }`}
                    onClick={() => showStory('inputfield', 'sizes')}
                    data-testid="inputfield-sizes-story"
                  >
                    Sizes
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-full justify-start ${
                      currentComponent === 'inputfield' && currentStory === 'states' ? 'bg-accent' : ''
                    }`}
                    onClick={() => showStory('inputfield', 'states')}
                    data-testid="inputfield-states-story"
                  >
                    States
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-full justify-start ${
                      currentComponent === 'inputfield' && currentStory === 'interactive' ? 'bg-accent' : ''
                    }`}
                    onClick={() => showStory('inputfield', 'interactive')}
                    data-testid="inputfield-interactive-story"
                  >
                    Interactive Demo
                  </Button>
                </div>
              )}
            </div>

            {/* DataTable Section */}
            <div className="space-y-1">
              <Button
                variant="ghost"
                className="w-full justify-between"
                onClick={() => toggleSection('datatable')}
                data-testid="datatable-section-toggle"
              >
                <div className="flex items-center space-x-3">
                  <Table className="h-4 w-4" />
                  <span className="font-medium">DataTable</span>
                </div>
                <ChevronDown 
                  className={`h-4 w-4 transform transition-transform ${
                    expandedSections.has('datatable') ? 'rotate-180' : ''
                  }`} 
                />
              </Button>
              {expandedSections.has('datatable') && (
                <div className="pl-7 space-y-1" data-testid="datatable-stories">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-full justify-start ${
                      currentComponent === 'datatable' && currentStory === 'default' ? 'bg-accent' : ''
                    }`}
                    onClick={() => showStory('datatable', 'default')}
                    data-testid="datatable-default-story"
                  >
                    Default
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-full justify-start ${
                      currentComponent === 'datatable' && currentStory === 'sorting' ? 'bg-accent' : ''
                    }`}
                    onClick={() => showStory('datatable', 'sorting')}
                    data-testid="datatable-sorting-story"
                  >
                    With Sorting
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-full justify-start ${
                      currentComponent === 'datatable' && currentStory === 'selection' ? 'bg-accent' : ''
                    }`}
                    onClick={() => showStory('datatable', 'selection')}
                    data-testid="datatable-selection-story"
                  >
                    With Selection
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-full justify-start ${
                      currentComponent === 'datatable' && currentStory === 'loading' ? 'bg-accent' : ''
                    }`}
                    onClick={() => showStory('datatable', 'loading')}
                    data-testid="datatable-loading-story"
                  >
                    Loading State
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-full justify-start ${
                      currentComponent === 'datatable' && currentStory === 'interactive' ? 'bg-accent' : ''
                    }`}
                    onClick={() => showStory('datatable', 'interactive')}
                    data-testid="datatable-interactive-story"
                  >
                    Interactive Demo
                  </Button>
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={() => setSidebarOpen(false)}
          data-testid="sidebar-overlay"
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-background border-b storybook-border p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
              data-testid="sidebar-toggle"
            >
              <Menu className="h-4 w-4" />
            </Button>
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-muted-foreground">
                {currentComponent === 'inputfield' ? 'InputField' : 'DataTable'}
              </span>
              <ChevronDown className="h-3 w-3 text-muted-foreground rotate-270" />
              <span className="font-medium">
                {currentStory.charAt(0).toUpperCase() + currentStory.slice(1).replace(/([A-Z])/g, ' $1')}
              </span>
            </div>
          </div>
          
          {/* Viewport Controls */}
          <div className="flex items-center space-x-2">
            <div className="hidden md:flex items-center space-x-1 bg-muted rounded-lg p-1">
              <Button
                variant={viewport === 'desktop' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewport('desktop')}
                data-testid="viewport-desktop"
              >
                <Dock className="h-4 w-4" />
              </Button>
              <Button
                variant={viewport === 'tablet' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewport('tablet')}
                data-testid="viewport-tablet"
              >
                <Tablet className="h-4 w-4" />
              </Button>
              <Button
                variant={viewport === 'mobile' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewport('mobile')}
                data-testid="viewport-mobile"
              >
                <Smartphone className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="ghost" size="sm" data-testid="fullscreen-toggle">
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Canvas */}
          <div className="flex-1 overflow-auto">
            <div className="p-8 min-h-full" data-testid="component-canvas">
              {renderContent()}
            </div>
          </div>

          {/* Controls Panel (Hidden on mobile) */}
          <div className="hidden xl:block w-80 bg-background border-l storybook-border overflow-y-auto">
            <div className="p-4 border-b storybook-border">
              <h3 className="font-semibold">Controls</h3>
              <p className="text-sm text-muted-foreground mt-1">Interact with component args</p>
            </div>
            <div className="p-4 space-y-4">
              {/* Documentation Link */}
              <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                <CardContent className="p-4">
                  <h4 className="font-medium text-blue-900 dark:text-blue-200 mb-2">Documentation</h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">
                    View full component documentation and API reference.
                  </p>
                  <Button 
                    size="sm" 
                    className="bg-blue-600 hover:bg-blue-700"
                    data-testid="view-docs-button"
                  >
                    View Docs <ExternalLink className="h-3 w-3 ml-1" />
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="space-y-2">
                <h4 className="font-medium">Quick Actions</h4>
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={resetDemo}
                    data-testid="reset-demo-button"
                  >
                    <RotateCcw className="h-3 w-3 mr-1" />
                    Reset
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={randomizeDemo}
                    data-testid="randomize-demo-button"
                  >
                    <Shuffle className="h-3 w-3 mr-1" />
                    Random
                  </Button>
                </div>
              </div>

              {/* Accessibility Info */}
              <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                <CardContent className="p-4">
                  <h4 className="font-medium text-green-900 dark:text-green-200 mb-2">
                    <Accessibility className="h-4 w-4 inline mr-2" />
                    Accessibility
                  </h4>
                  <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                    <li>• ARIA labels included</li>
                    <li>• Keyboard navigation</li>
                    <li>• Screen reader support</li>
                    <li>• Focus management</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
