import pleubianLarge from '~/assets/pleubian-3d-large.jpg';
import pleubianPlaceholder from '~/assets/pleubian-3d-placeholder.jpg';
import pleubian from '~/assets/pleubian-3d.jpg';
import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import {
  ProjectContainer,
  ProjectHeader,
  ProjectImage,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import { Link, useSearchParams } from '@remix-run/react';
import { Fragment } from 'react';
import { media } from '~/utils/style';
import { baseMeta } from '~/utils/meta';
import styles from './accompagnement.module.css';

const LANGS = [
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'br', label: 'BZH', name: 'Brezhoneg' },
];

const TEXT = {
  fr: {
    title: 'Accompagnement à la vente',
    description:
      "J'aide des propriétaires à préparer la vente de leurs biens professionnels : comprendre leurs enjeux, monter un dossier solide et présenter le bien sous son meilleur jour.",
    roles: ['Découverte des enjeux', 'Étude de marché', 'Dossier acheteur', 'Visite 3D'],
    linkLabel: 'Voir la visite 3D',
    alt: "Visite 3D d'un hôtel-restaurant à Pleubian : le rez-de-chaussée meublé et la fiche de la salle du dôme.",
    methodHeading: 'Ma méthode',
    steps: [
      {
        name: 'Comprendre le propriétaire',
        text: 'Un rendez-vous de découverte pour poser le calendrier, le prix visé, les contraintes et ce qui est vendu ou conservé.',
      },
      {
        name: 'Lire le marché',
        text: "Une étude des biens comparables autour du bien et des profils d'acheteurs crédibles, pour fixer une stratégie de vente réaliste.",
      },
      {
        name: 'Préparer le dossier',
        text: "La liste complète des pièces qu'un acheteur demandera : plans, actes, diagnostics, chiffres d'exploitation, pour éviter les mauvaises surprises en fin de parcours.",
      },
      {
        name: 'Mettre le bien en valeur',
        text: "Une présentation claire et une visite 3D interactive, pour qu'un acheteur comprenne le bien avant même de se déplacer.",
      },
    ],
    caseHeading: 'Hôtel-restaurant à Pleubian',
    case: [
      "Au cœur de la presqu'île de Pleubian, dans les Côtes-d'Armor, un établissement de 807 m² sur trois niveaux : bar, deux salles de restaurant, cuisine professionnelle, cinq chambres d'hôtes, trois chambres pour le personnel et un logement de fonction.",
      "Pour le présenter aux acheteurs, j'ai reconstitué le bâtiment en 3D à partir des plans et d'une visite filmée sur place. Chaque pièce s'ouvre avec ses photos, sa surface et l'histoire de ses matériaux, du sol récupéré au Théâtre de l'Odéon aux chaînages en granit du pays.",
    ],
    cta: 'Ouvrir la visite 3D',
    langsLabel: 'Langue',
  },
  en: {
    title: 'Property sale support',
    description:
      'I help owners prepare the sale of their business premises: understanding what matters to them, building a solid file and presenting the property at its best.',
    roles: ['Owner discovery', 'Market study', 'Buyer file', '3D tour'],
    linkLabel: 'View the 3D tour',
    alt: '3D tour of a hotel-restaurant in Pleubian: the furnished ground floor and the details of the dome dining room.',
    methodHeading: 'My method',
    steps: [
      {
        name: 'Understand the owner',
        text: 'A discovery meeting to set the timeline, the target price, the constraints and what is sold or kept.',
      },
      {
        name: 'Read the market',
        text: 'A study of comparable properties nearby and of credible buyer profiles, to set a realistic sales strategy.',
      },
      {
        name: 'Prepare the file',
        text: 'The full list of documents a buyer will ask for: plans, deeds, surveys and trading figures, to avoid unpleasant surprises at the end of the process.',
      },
      {
        name: 'Showcase the property',
        text: 'A clear presentation and an interactive 3D tour, so that a buyer understands the property before even travelling.',
      },
    ],
    caseHeading: 'Hotel-restaurant in Pleubian',
    case: [
      "In the heart of the Pleubian peninsula, in the Côtes-d'Armor in Brittany, an 807 m² establishment over three levels: bar, two dining rooms, professional kitchen, five guest rooms, three staff rooms and owner's accommodation.",
      "To present it to buyers, I rebuilt the building in 3D from the plans and a filmed visit on site. Each room opens with its photos, its floor area and the story of its materials, from the floor salvaged from the Théâtre de l'Odéon to the local granite quoins.",
    ],
    cta: 'Open the 3D tour',
    langsLabel: 'Language',
  },
  br: {
    title: "Ambroug d'ar gwerzhañ",
    description:
      "Skoazellañ a ran perc'henned da brientiñ gwerzh o savadurioù a vicher : kompren ar pezh a gont evito, sevel un teuliad start ha kinnig o madoù en o gwellañ.",
    roles: ["Anaout ar perc'henn", "Studiadenn ar marc'had", 'Teuliad ar prener', 'Gweladenn 3D'],
    linkLabel: 'Gwelet ar weladenn 3D',
    alt: 'Gweladenn 3D un ostaleri-preti e Pleuvihan : ar rez-an-douar gant e arrebeuri ha fichenn sal ar gupolenn.',
    methodHeading: 'Ma hentenn',
    steps: [
      {
        name: "Kompren ar perc'henn",
        text: 'Un emgav anaout evit lakaat an deiziadur, ar priz klasket, an diaesterioù hag ar pezh a vez gwerzhet pe miret.',
      },
      {
        name: "Lenn ar marc'had",
        text: 'Ur studiadenn war ar madoù heñvel tro-dro hag war ar brenerien a c\'hallfe bezañ dedennet, evit merkañ ur strategiezh gwerzhañ a dalvez.',
      },
      {
        name: 'Prientiñ an teuliad',
        text: "Roll klok an teulioù a vo goulennet gant ur prener : steuñvennoù, aktaoù, diagnozoù, niveroù ar c'henwerzh, evit chom hep kaout souezhadennoù fall e fin an hent.",
      },
      {
        name: 'Lakaat an ti war wel',
        text: 'Ur ginnigadenn sklaer hag ur weladenn 3D etreoberiat, evit ma kompreno ur prener an ti a-raok zoken dont war al lec\'h.',
      },
    ],
    caseHeading: 'Ostaleri-preti e Pleuvihan',
    case: [
      "E kreiz ledenez Pleuvihan, en Aodoù-an-Arvor, un ti-kenwerzh 807 m² war dri live : tavarn, div sal-preti, kegin vicher, pemp kambr-degemer, teir c'hambr evit an implijidi hag ul lojeiz evit an embregerien.",
      "Evit e ginnig d'ar brenerien, em eus adsavet ar savadur e 3D diouzh ar steuñvennoù hag ur weladenn filmet war al lec'h. Pep pezh a zigor gant e luc'hskeudennoù, e c'horread hag istor e zanvezioù, eus al leur adtapet e C'hoariva an Odéon betek ar chadennadurioù e granit ar vro.",
    ],
    cta: 'Digeriñ ar weladenn 3D',
    langsLabel: 'Yezh',
  },
};

const pickLang = value => (TEXT[value] ? value : 'fr');

// fichier statique servi depuis public/pleubian : on force un vrai chargement de page
const tourLinkProps = { target: '_blank', rel: 'noopener', reloadDocument: true };

export const meta = ({ location }) => {
  const t = TEXT[pickLang(new URLSearchParams(location.search).get('lang'))];
  return baseMeta({ title: t.title, description: t.description, prefix: '' });
};

function LangSwitch({ lang, label }) {
  return (
    <nav className={styles.langs} aria-label={label}>
      {LANGS.map(item => (
        <Link
          key={item.code}
          className={styles.lang}
          to={{ search: item.code === 'fr' ? '' : `?lang=${item.code}` }}
          aria-label={item.name}
          aria-current={item.code === lang ? 'true' : undefined}
          lang={item.code}
          preventScrollReset
          replace
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export const Accompagnement = () => {
  const [params] = useSearchParams();
  const lang = pickLang(params.get('lang'));
  const t = TEXT[lang];
  const tourUrl = `/pleubian/index.html?lang=${lang}`;

  return (
    <Fragment>
      <ProjectContainer className={styles.accompagnement} lang={lang}>
        <ProjectHeader
          title={t.title}
          description={t.description}
          url={tourUrl}
          linkLabel={t.linkLabel}
          linkProps={tourLinkProps}
          roles={t.roles}
        >
          <LangSwitch lang={lang} label={t.langsLabel} />
        </ProjectHeader>
        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectImage
              srcSet={`${pleubian} 1280w, ${pleubianLarge} 2560w`}
              width={1280}
              height={800}
              placeholder={pleubianPlaceholder}
              alt={t.alt}
              sizes={`(max-width: ${media.mobile}px) 100vw, (max-width: ${media.tablet}px) 90vw, 80vw`}
            />
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection>
          <ProjectTextRow>
            <ProjectSectionHeading>{t.methodHeading}</ProjectSectionHeading>
            {t.steps.map((step, index) => (
              <ProjectSectionText key={step.name}>
                <strong>
                  {index + 1}. {step.name}.
                </strong>{' '}
                {step.text}
              </ProjectSectionText>
            ))}
          </ProjectTextRow>
        </ProjectSection>
        <ProjectSection light>
          <ProjectTextRow>
            <ProjectSectionHeading>{t.caseHeading}</ProjectSectionHeading>
            {t.case.map(text => (
              <ProjectSectionText key={text}>{text}</ProjectSectionText>
            ))}
            <div className={styles.cta}>
              <Button iconHoverShift href={tourUrl} iconEnd="arrow-right" {...tourLinkProps}>
                {t.cta}
              </Button>
            </div>
          </ProjectTextRow>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </Fragment>
  );
};
