import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { devices } from "@/data/devices"
import { DeviceCard } from "./device-card"

const HEADING_ID = "devices-heading"

export function DevicesSection() {
  return (
    <section id="devices" aria-labelledby={HEADING_ID}>
      <Container className="flex flex-col gap-section-mobile lg:gap-section-laptop 2xl:gap-section-desktop">
        <SectionHeading
          titleId={HEADING_ID}
          className="lg:pr-37.5 2xl:pr-75"
          titleClassName="max-lg:text-20"
          title="We Provide you streaming experience across various devices."
          description="With StreamVibe, you can enjoy your favorite movies anytime, anywhere. Our platform is designed to be compatible with a wide range of devices, ensuring that you never miss a moment of entertainment."
        />

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 2xl:gap-7.5">
          {devices.map((device) => (
            <li key={device.name}>
              <DeviceCard device={device} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
