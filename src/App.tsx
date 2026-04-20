import * as React from 'react'
import { darkTheme, lightTheme } from './styles/theme.css'

// Tier 1
import { Separator } from './components/ui/separator/separator'
import { Label } from './components/ui/label/label'
import { Skeleton } from './components/ui/skeleton/skeleton'
import { Input } from './components/ui/input/input'
import { Textarea } from './components/ui/textarea/textarea'
import { Progress } from './components/ui/progress/progress'
import { Slider } from './components/ui/slider/slider'
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from './components/ui/collapsible/collapsible'
import { ScrollArea } from './components/ui/scroll-area/scroll-area'

// Tier 2
import { Button } from './components/ui/button/button'
import { Badge } from './components/ui/badge/badge'
import { Alert, AlertTitle, AlertDescription } from './components/ui/alert/alert'
import { Toggle } from './components/ui/toggle/toggle'
import { Switch } from './components/ui/switch/switch'
import { Checkbox } from './components/ui/checkbox/checkbox'
import { RadioGroup, RadioGroupItem } from './components/ui/radio-group/radio-group'
import { Avatar, AvatarImage, AvatarFallback } from './components/ui/avatar/avatar'

// Tier 3
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './components/ui/card/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from './components/ui/tabs/tabs'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './components/ui/accordion/accordion'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './components/ui/dialog/dialog'
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from './components/ui/tooltip/tooltip'
import { Popover, PopoverTrigger, PopoverContent } from './components/ui/popover/popover'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from './components/ui/select/select'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from './components/ui/dropdown-menu/dropdown-menu'
import { NumberField, NumberFieldGroup, NumberFieldInput, NumberFieldDecrement, NumberFieldIncrement } from './components/ui/number-field/number-field'
import { Meter } from './components/ui/meter/meter'

const section = (title: string, content: React.ReactNode) => (
  <section key={title} style={{ marginBottom: '3rem' }}>
    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{title}</h2>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
      {content}
    </div>
  </section>
)

export default function App() {
  const [isDark, setIsDark] = React.useState(false)
  const [sliderValue, setSliderValue] = React.useState<number[]>([40])
  const [progressValue] = React.useState(60)
  const [checked, setChecked] = React.useState(false)
  const [toggled, setToggled] = React.useState(false)
  const [switchOn, setSwitchOn] = React.useState(false)

  return (
    <div
      className={isDark ? darkTheme : lightTheme}
      style={{
        minHeight: '100vh',
        padding: '2rem',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div style={{ maxWidth: '60rem', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0 }}>vanilla-shadcn</h1>
            <p style={{ marginTop: '0.25rem', opacity: 0.7 }}>shadcn/ui components powered by vanilla-extract + Base UI</p>
          </div>
          <Button variant="outline" onClick={() => setIsDark(!isDark)}>
            {isDark ? 'Light' : 'Dark'}
          </Button>
        </div>

        {section('Buttons', <>
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </>)}

        {section('Badges', <>
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
        </>)}

        {section('Alert', <>
          <Alert style={{ width: '100%' }}>
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>This is a default alert using vanilla-extract styles.</AlertDescription>
          </Alert>
          <Alert variant="destructive" style={{ width: '100%' }}>
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>Something went wrong. Please try again.</AlertDescription>
          </Alert>
        </>)}

        {section('Avatar', <>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </>)}

        {section('Card', <>
          <Card style={{ width: '24rem' }}>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description goes here.</CardDescription>
            </CardHeader>
            <CardContent>
              <p style={{ fontSize: '0.875rem' }}>Card content area.</p>
            </CardContent>
            <CardFooter style={{ gap: '0.5rem' }}>
              <Button size="sm">Action</Button>
              <Button size="sm" variant="outline">Cancel</Button>
            </CardFooter>
          </Card>
        </>)}

        {section('Tabs', <>
          <Tabs defaultValue="account" style={{ width: '28rem' }}>
            <TabsList>
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="account"><p style={{ fontSize: '0.875rem', padding: '0.5rem 0' }}>Account settings content.</p></TabsContent>
            <TabsContent value="password"><p style={{ fontSize: '0.875rem', padding: '0.5rem 0' }}>Password settings content.</p></TabsContent>
            <TabsContent value="settings"><p style={{ fontSize: '0.875rem', padding: '0.5rem 0' }}>General settings content.</p></TabsContent>
          </Tabs>
        </>)}

        {section('Accordion', <>
          <Accordion style={{ width: '28rem' }}>
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Is it styled?</AccordionTrigger>
              <AccordionContent>Yes. It comes with default styles using vanilla-extract.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Is it animated?</AccordionTrigger>
              <AccordionContent>Yes. It&apos;s animated by default with CSS keyframes.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </>)}

        {section('Form Controls', <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '16rem' }}>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '16rem' }}>
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" placeholder="Type your message here." rows={3} />
          </div>
        </>)}

        {section('Checkbox & Switch', <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Checkbox
              id="terms"
              checked={checked}
              onCheckedChange={(v) => setChecked(Boolean(v))}
            />
            <Label htmlFor="terms">Accept terms</Label>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Switch
              id="airplane"
              checked={switchOn}
              onCheckedChange={setSwitchOn}
            />
            <Label htmlFor="airplane">Airplane mode</Label>
          </div>
        </>)}

        {section('Radio Group', <>
          <RadioGroup defaultValue="option-1" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <RadioGroupItem value="option-1" id="r1" />
              <Label htmlFor="r1">Option 1</Label>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <RadioGroupItem value="option-2" id="r2" />
              <Label htmlFor="r2">Option 2</Label>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <RadioGroupItem value="option-3" id="r3" />
              <Label htmlFor="r3">Option 3</Label>
            </div>
          </RadioGroup>
        </>)}

        {section('Toggle', <>
          <Toggle pressed={toggled} onPressedChange={setToggled}>Bold</Toggle>
          <Toggle variant="outline">Outline</Toggle>
          <Toggle size="sm">Small</Toggle>
          <Toggle disabled>Disabled</Toggle>
        </>)}

        {section('Slider & Progress', <>
          <div style={{ width: '20rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <Label style={{ display: 'block', marginBottom: '0.5rem' }}>Slider: {sliderValue[0]}</Label>
              <Slider
                value={sliderValue}
                onValueChange={(v) => setSliderValue(Array.isArray(v) ? [...v] : [v as number])}
                max={100}
                step={1}
              />
            </div>
            <div>
              <Label style={{ display: 'block', marginBottom: '0.5rem' }}>Progress: {progressValue}%</Label>
              <Progress value={progressValue} />
            </div>
            <div>
              <Label style={{ display: 'block', marginBottom: '0.5rem' }}>Meter: 75%</Label>
              <Meter value={75} />
            </div>
          </div>
        </>)}

        {section('Select', <>
          <Select>
            <SelectTrigger style={{ width: '12rem' }}>
              <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="grape">Grape</SelectItem>
            </SelectContent>
          </Select>
        </>)}

        {section('Dropdown Menu', <>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="outline">Open Menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </>)}

        {section('Dialog', <>
          <Dialog>
            <DialogTrigger>
              <Button>Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Dialog Title</DialogTitle>
                <DialogDescription>This dialog is styled with vanilla-extract.</DialogDescription>
              </DialogHeader>
              <p style={{ fontSize: '0.875rem' }}>Dialog body content goes here.</p>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Confirm</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </>)}

        {section('Tooltip', <>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Button variant="outline">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent>This is a tooltip!</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </>)}

        {section('Popover', <>
          <Popover>
            <PopoverTrigger>
              <Button variant="outline">Open Popover</Button>
            </PopoverTrigger>
            <PopoverContent>
              <p style={{ fontSize: '0.875rem' }}>Popover content here.</p>
            </PopoverContent>
          </Popover>
        </>)}

        {section('Number Field', <>
          <NumberField defaultValue={10} min={0} max={100}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </>)}

        {section('Collapsible', <>
          <Collapsible style={{ width: '22rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>@peduarte starred 3 repos</span>
              <CollapsibleTrigger>
                <Button variant="ghost" size="icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 15 5 5 5-5" /></svg>
                </Button>
              </CollapsibleTrigger>
            </div>
            <div style={{ borderRadius: '0.5rem', border: '1px solid', borderColor: 'oklch(0.922 0 0)', padding: '0.75rem', marginTop: '0.5rem', fontSize: '0.875rem' }}>
              @radix-ui/primitives
            </div>
            <CollapsibleContent>
              <div style={{ borderRadius: '0.5rem', border: '1px solid', borderColor: 'oklch(0.922 0 0)', padding: '0.75rem', marginTop: '0.5rem', fontSize: '0.875rem' }}>
                @radix-ui/colors
              </div>
              <div style={{ borderRadius: '0.5rem', border: '1px solid', borderColor: 'oklch(0.922 0 0)', padding: '0.75rem', marginTop: '0.5rem', fontSize: '0.875rem' }}>
                @stitches/react
              </div>
            </CollapsibleContent>
          </Collapsible>
        </>)}

        {section('Scroll Area', <>
          <ScrollArea style={{ height: '10rem', width: '20rem', borderRadius: '0.5rem', border: '1px solid oklch(0.922 0 0)' }}>
            <div style={{ padding: '1rem' }}>
              {Array.from({ length: 20 }, (_, i) => (
                <p key={i} style={{ fontSize: '0.875rem', padding: '0.25rem 0' }}>Item {i + 1}</p>
              ))}
            </div>
          </ScrollArea>
        </>)}

        {section('Skeleton', <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '20rem' }}>
            <Skeleton style={{ height: '1.25rem', width: '60%' }} />
            <Skeleton style={{ height: '1.25rem', width: '80%' }} />
            <Skeleton style={{ height: '1.25rem', width: '40%' }} />
          </div>
        </>)}

        <Separator style={{ margin: '2rem 0' }} />
        <p style={{ fontSize: '0.75rem', opacity: 0.5, textAlign: 'center' }}>
          vanilla-shadcn — shadcn/ui components with vanilla-extract + Base UI
        </p>
      </div>
    </div>
  )
}
