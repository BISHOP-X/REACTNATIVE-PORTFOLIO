import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function ExperienceScreen() {
  const experiences = [
    {
      title: 'Software Engineering Intern',
      company: 'IHS Towers',
      period: 'Recent Experience',
      description: 'Delivered 2 complete enterprise systems with advanced analytics dashboards',
      projects: [
        {
          name: 'Tower Maintenance Management System',
          features: [
            'Full CRUD tower management',
            'Automated maintenance scheduling',
            'Technician assignment & workload management',
            'Interactive dashboards with analytics',
          ],
        },
        {
          name: 'Tower Management & Investment System',
          features: [
            'Comprehensive tower information management',
            'Maintenance dashboard with trend visualization',
            'Investment insights with performance metrics',
            'Responsive design with visual elements',
          ],
        },
      ],
      technologies: ['ASP.NET Core MVC', 'C#', 'Entity Framework', 'SQL Server', 'Chart.js'],
    },
  ];

  const achievements = [
    'Delivered 2 complete enterprise systems',
    'Implemented advanced analytics dashboards',
    'Streamlined maintenance scheduling processes',
    'Enhanced tower management efficiency',
    'Applied modern development practices',
  ];

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Work Experience</Text>
        <Text style={styles.headerSubtitle}>Professional Journey</Text>
      </LinearGradient>

      <View style={styles.content}>
        {experiences.map((exp, index) => (
          <View key={index} style={styles.experienceCard}>
            <View style={styles.timeline}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineLine} />
            </View>

            <View style={styles.experienceContent}>
              <View style={styles.periodBadge}>
                <Text style={styles.periodText}>{exp.period}</Text>
              </View>
              
              <Text style={styles.jobTitle}>{exp.title}</Text>
              <Text style={styles.company}>{exp.company}</Text>
              <Text style={styles.description}>{exp.description}</Text>

              <View style={styles.projectsSection}>
                <Text style={styles.sectionTitle}>Key Projects</Text>
                {exp.projects.map((project, pIndex) => (
                  <View key={pIndex} style={styles.projectCard}>
                    <Text style={styles.projectName}>{project.name}</Text>
                    {project.features.map((feature, fIndex) => (
                      <View key={fIndex} style={styles.featureItem}>
                        <View style={styles.bulletPoint} />
                        <Text style={styles.featureText}>{feature}</Text>
                      </View>
                    ))}
                  </View>
                ))}
              </View>

              <View style={styles.techSection}>
                <Text style={styles.techTitle}>Technologies Used</Text>
                <View style={styles.techContainer}>
                  {exp.technologies.map((tech, tIndex) => (
                    <View key={tIndex} style={styles.techBadge}>
                      <Text style={styles.techText}>{tech}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.achievementsCard}>
          <Text style={styles.achievementsTitle}>Key Achievements</Text>
          {achievements.map((achievement, index) => (
            <View key={index} style={styles.achievementItem}>
              <Text style={styles.achievementIcon}>✨</Text>
              <Text style={styles.achievementText}>{achievement}</Text>
            </View>
          ))}
        </View>

        <View style={styles.educationCard}>
          <Text style={styles.sectionTitle}>Education</Text>
          <Text style={styles.degree}>B.Sc. in Software Engineering</Text>
          <Text style={styles.school}>Babcock University, Nigeria</Text>
          <Text style={styles.years}>2022 – 2026 (Expected)</Text>
          <Text style={styles.educationNote}>
            Focus on practical coding, AI/ML, and modern web development
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 25,
    paddingHorizontal: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 6,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  content: {
    padding: 16,
  },
  experienceCard: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timeline: {
    alignItems: 'center',
    marginRight: 16,
  },
  timelineDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#667eea',
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#e2e8f0',
    marginTop: 4,
  },
  experienceContent: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  periodBadge: {
    backgroundColor: '#f0f4ff',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  periodText: {
    color: '#667eea',
    fontSize: 11,
    fontWeight: '600',
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  company: {
    fontSize: 15,
    fontWeight: '600',
    color: '#667eea',
    marginBottom: 10,
  },
  description: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 20,
    marginBottom: 16,
  },
  projectsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  projectCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#667eea',
  },
  projectName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#667eea',
    marginRight: 10,
    marginTop: 6,
  },
  featureText: {
    flex: 1,
    fontSize: 13,
    color: '#64748b',
    lineHeight: 20,
  },
  techSection: {
    marginTop: 8,
  },
  techTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  techBadge: {
    backgroundColor: '#f0f4ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    margin: 4,
  },
  techText: {
    fontSize: 12,
    color: '#667eea',
    fontWeight: '500',
  },
  achievementsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  achievementsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  achievementIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  achievementText: {
    flex: 1,
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
  },
  educationCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  degree: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  school: {
    fontSize: 15,
    color: '#667eea',
    fontWeight: '500',
    marginBottom: 4,
  },
  years: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 12,
  },
  educationNote: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
    fontStyle: 'italic',
  },
});
