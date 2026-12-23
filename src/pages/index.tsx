import type { GetStaticProps, NextPage } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { MainLayout } from '@components/layouts/MainLayout'
import {
  Competitions,
  // ContactMe,
  Ending,
  Hero,
  SelectedProjects,
  SlashDivider,
  WorkExperience,
} from '@components/structure'
import { useLogMessage } from '@utils/hooks/use-log-message'
import { config } from '@config/config'
import { AboutMe } from '@components/structure/aboutme/aboutme'

const Home: NextPage = () => {
  useLogMessage()

  return (
    <MainLayout>
      <Hero />
      <SlashDivider />
      <SelectedProjects />
      <WorkExperience />
      <Competitions />
      <AboutMe />
      <Ending />
      {/* <ContactMe /> */}
    </MainLayout>
  )
}

export const getStaticProps: GetStaticProps = async ({
  locale = config.defaultLocale,
}) => ({
  props: {
    ...(await serverSideTranslations(locale, ['common'])),
  },
})

export default Home
