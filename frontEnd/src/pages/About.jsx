
import { Link } from "react-router-dom";
import styled from "styled-components";

const Page = styled.main`
  min-height: 100vh;
  background: #f7f8f5;
  color: #1d3028;
`;

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2.2rem 8%;
  background: #fff;

  @media (max-width: 600px) {
    padding: 2rem;
  }
`;

const Logo = styled(Link)`
  color: #183b2c;
  font-size: 2.4rem;
  font-weight: 800;
  text-decoration: none;
  letter-spacing: -1px;
`;

const LoginLink = styled(Link)`
  background: #1d4935;
  color: white;
  padding: 1.1rem 2.2rem;
  border-radius: 8px;
  text-decoration: none;
  font-size: 1.4rem;
  font-weight: 600;
  transition: background 0.2s;

  &:hover {
    background: #286447;
  }
`;

const Hero = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 5rem;
  padding: 7rem 8%;
  max-width: 1440px;
  margin: 0 auto;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    padding: 5rem 2rem;
    gap: 3rem;
  }
`;

const HeroContent = styled.div`
  max-width: 580px;
`;

const Eyebrow = styled.span`
  display: inline-block;
  color: #66816f;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 2rem;
`;

const Heading = styled.h1`
  font-size: clamp(4rem, 5.5vw, 6.8rem);
  line-height: 1.08;
  letter-spacing: -3px;
  color: #183b2c;
  margin-bottom: 2.5rem;

  span {
    color: #8b9d78;
  }
`;

const Description = styled.p`
  font-size: 1.7rem;
  line-height: 1.8;
  color: #69776e;
  margin-bottom: 3rem;
`;

const PrimaryButton = styled(Link)`
  display: inline-block;
  background: #1d4935;
  color: white;
  padding: 1.5rem 2.8rem;
  border-radius: 8px;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: 600;
  transition: all 0.2s;

  &:hover {
    background: #286447;
    transform: translateY(-2px);
  }
`;

const HeroImage = styled.img`
  width: 100%;
  height: 430px;
  object-fit: cover;
  border-radius: 18px;
  box-shadow: 0 20px 50px rgba(29, 48, 40, 0.12);

  @media (max-width: 800px) {
    height: 300px;
  }
`;

const Section = styled.section`
  padding: 7rem 8%;
  text-align: center;

  @media (max-width: 600px) {
    padding: 5rem 2rem;
  }
`;

const SectionTitle = styled.h2`
  font-size: clamp(2.8rem, 4vw, 4rem);
  color: #183b2c;
  margin-bottom: 1.5rem;
`;

const SectionDescription = styled.p`
  max-width: 650px;
  margin: 0 auto 4rem;
  color: #69776e;
  font-size: 1.6rem;
  line-height: 1.8;
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 750px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled.article`
  background: white;
  padding: 3.5rem 2.5rem;
  border-radius: 14px;
  text-align: left;
  border: 1px solid #e8ece6;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(29, 48, 40, 0.08);
  }

  h3 {
    font-size: 2rem;
    margin: 1.5rem 0 1rem;
    color: #234632;
  }

  p {
    color: #69776e;
    font-size: 1.5rem;
    line-height: 1.7;
  }
`;

const FeatureIcon = styled.div`
  font-size: 3rem;
`;

const TechSection = styled.section`
  background: #183b2c;
  color: white;
  text-align: center;
  padding: 7rem 8%;
`;

const TechTitle = styled.h2`
  font-size: clamp(2.8rem, 4vw, 4rem);
  margin-bottom: 1.5rem;
`;

const TechDescription = styled.p`
  color: #c1d0c4;
  font-size: 1.6rem;
  margin-bottom: 3.5rem;
`;

const TechGrid = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1.2rem;
`;

const TechBadge = styled.span`
  border: 1px solid #547361;
  background: #254c38;
  padding: 1.2rem 2rem;
  border-radius: 30px;
  font-size: 1.4rem;
  font-weight: 500;
`;

const Footer = styled.footer`
  background: #112b20;
  color: #c1d0c4;
  padding: 3rem 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;

  p {
    font-size: 1.3rem;
  }

  a {
    color: white;
    text-decoration: none;
    font-size: 1.4rem;
  }
`;

function About() {
    const technologies = [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "React Query",
        "React Hook Form",
        "AWS EC2",
        "Nginx",
        "PM2",
    ];

    return (
        <Page>
            <Header>
                <Logo to="/">Wild Oasis.</Logo>
                <LoginLink to="/login">Sign in →</LoginLink>
            </Header>

            <Hero>
                <HeroContent>
                    <Eyebrow>Hospitality management, simplified</Eyebrow>

                    <Heading>
                        A better way to manage <span>every stay.</span>
                    </Heading>

                    <Description>
                        Wild Oasis is a full-stack hotel management platform
                        designed to simplify cabin reservations, manage bookings,
                        and create a seamless experience for guests and administrators.
                    </Description>

                    <PrimaryButton to="/login">
                        Explore the application →
                    </PrimaryButton>
                </HeroContent>

                <HeroImage
                    src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=85"
                    alt="Modern cabin surrounded by nature"
                />
            </Hero>

            <Section>
                <Eyebrow>What you can do</Eyebrow>
                <SectionTitle>Everything in one place.</SectionTitle>

                <SectionDescription>
                    A unified platform for managing hotel operations,
                    reservations, and guest interactions.
                </SectionDescription>

                <FeatureGrid>
                    <FeatureCard>
                        <FeatureIcon>🏡</FeatureIcon>
                        <h3>Cabin Management</h3>
                        <p>
                            Create, update, and manage cabin information,
                            pricing, capacity, and availability.
                        </p>
                    </FeatureCard>

                    <FeatureCard>
                        <FeatureIcon>📅</FeatureIcon>
                        <h3>Booking Management</h3>
                        <p>
                            Track reservations, manage booking statuses,
                            and monitor revenue from a central dashboard.
                        </p>
                    </FeatureCard>

                    <FeatureCard>
                        <FeatureIcon>✨</FeatureIcon>
                        <h3>Guest Experience</h3>
                        <p>
                            Explore cabins, view details, make reservations,
                            and manage personal bookings.
                        </p>
                    </FeatureCard>
                </FeatureGrid>
            </Section>

            <TechSection>
                <Eyebrow>Built with modern technologies</Eyebrow>
                <TechTitle>Under the hood.</TechTitle>

                <TechDescription>
                    A full-stack application built and deployed using modern
                    development tools and cloud infrastructure.
                </TechDescription>

                <TechGrid>
                    {technologies.map((technology) => (
                        <TechBadge key={technology}>
                            {technology}
                        </TechBadge>
                    ))}
                </TechGrid>
            </TechSection>

            <Footer>
                <p>© {new Date().getFullYear()} Wild Oasis. Built as a full-stack project.</p>
                <a
                    href="https://github.com/Jenit-JRA/wild-oasis"
                    target="_blank"
                    rel="noreferrer"
                >
                    View source on GitHub ↗
                </a>
            </Footer>
        </Page>
    );
}

export default About;
