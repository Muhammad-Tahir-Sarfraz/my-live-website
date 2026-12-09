import Button from '../components/Button'
import Section from '../components/Section'
import usePageTitle from '../components/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <Section tone="white">
      <div className="mx-auto max-w-xl py-10 text-center">
        <h1 className="text-4xl font-black md:text-5xl">Page not found</h1>
        <p className="mt-4 text-neutral-600">That page doesn&rsquo;t exist or has moved.</p>
        <div className="mt-8">
          <Button to="/" variant="dark">Back to home</Button>
        </div>
      </div>
    </Section>
  )
}
