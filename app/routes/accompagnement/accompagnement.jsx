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
import { Fragment } from 'react';
import { media } from '~/utils/style';
import { baseMeta } from '~/utils/meta';
import styles from './accompagnement.module.css';

const title = 'Accompagnement à la vente';
const description =
  "J'aide des propriétaires à préparer la vente de leurs biens professionnels : comprendre leurs enjeux, monter un dossier solide et présenter le bien sous son meilleur jour.";
const roles = ['Découverte des enjeux', 'Étude de marché', 'Dossier acheteur', 'Visite 3D'];
// fichier statique servi depuis public/pleubian : on force un vrai chargement de page
const tourUrl = '/pleubian/index.html';
const tourLinkProps = { target: '_blank', rel: 'noopener', reloadDocument: true };

const steps = [
  {
    name: 'Comprendre le propriétaire',
    text: "Un rendez-vous de découverte pour poser le calendrier, le prix visé, les contraintes et ce qui est vendu ou conservé.",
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
];

export const meta = () => {
  return baseMeta({ title, description, prefix: '' });
};

export const Accompagnement = () => {
  return (
    <Fragment>
      <ProjectContainer className={styles.accompagnement}>
        <ProjectHeader
          title={title}
          description={description}
          url={tourUrl}
          linkLabel="Voir la visite 3D"
          linkProps={tourLinkProps}
          roles={roles}
        />
        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectImage
              srcSet={`${pleubian} 1280w, ${pleubianLarge} 2560w`}
              width={1280}
              height={800}
              placeholder={pleubianPlaceholder}
              alt="Visite 3D d'un hôtel-restaurant à Pleubian : le rez-de-chaussée meublé et la fiche de la salle du dôme."
              sizes={`(max-width: ${media.mobile}px) 100vw, (max-width: ${media.tablet}px) 90vw, 80vw`}
            />
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection>
          <ProjectTextRow>
            <ProjectSectionHeading>Ma méthode</ProjectSectionHeading>
            {steps.map((step, index) => (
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
            <ProjectSectionHeading>Hôtel-restaurant à Pleubian</ProjectSectionHeading>
            <ProjectSectionText>
              Au cœur de la presqu'île de Pleubian, dans les Côtes-d'Armor, un
              établissement de 807 m² sur trois niveaux : bar, deux salles de restaurant,
              cuisine professionnelle, cinq chambres d'hôtes, trois chambres pour le
              personnel et un logement de fonction.
            </ProjectSectionText>
            <ProjectSectionText>
              Pour le présenter aux acheteurs, j'ai reconstitué le bâtiment en 3D à partir
              des plans et d'une visite filmée sur place. Chaque pièce s'ouvre avec ses
              photos, sa surface et l'histoire de ses matériaux, du sol récupéré au
              Théâtre de l'Odéon aux chaînages en granit du pays.
            </ProjectSectionText>
            <div className={styles.cta}>
              <Button iconHoverShift href={tourUrl} iconEnd="arrow-right" {...tourLinkProps}>
                Ouvrir la visite 3D
              </Button>
            </div>
          </ProjectTextRow>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </Fragment>
  );
};
