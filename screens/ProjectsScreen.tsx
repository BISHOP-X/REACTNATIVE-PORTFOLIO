import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProjectsScreen() {
  const projects = [
    {
      title: 'Fadassols Group',
      role: 'Full-Stack Developer',
      description: 'Comprehensive corporate website for dynamic conglomerate spanning Media, Technology, Real Estate & Agribusiness.',
      highlights: ['6 business sectors', 'Global presence (Nigeria & UK)', '15+ subsidiaries'],
      tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      color: '#667eea',
    },
    {
      title: 'MindWell AI',
      role: 'AI Developer',
      description: 'AI-powered mental health assistant with advanced In-Context Learning capabilities.',
      highlights: ['Natural language processing', 'Contextual responses', 'Mental health resources'],
      tech: ['PyTorch', 'Hugging Face', 'In-Context Learning', 'Python'],
      color: '#ec4899',
    },
    {
      title: 'IHS Travel Manager',
      role: 'Intern Developer',
      description: 'Corporate travel management platform developed during IHS Towers internship.',
      highlights: ['Travel booking system', 'Expense tracking', 'Corporate management tools'],
      tech: ['ASP.NET Core MVC', 'C#', 'SQL Server', 'Entity Framework'],
      color: '#f59e0b',
    },
    {
      title: 'Bishop AI',
      role: 'AI Developer',
      description: 'Advanced AI assistant with sophisticated In-Context Learning capabilities.',
      highlights: ['Context-aware responses', 'Learning from interactions', 'Advanced NLP'],
      tech: ['PyTorch', 'Hugging Face', 'Advanced ML', 'Python'],
      color: '#8b5cf6',
    },
    {
      title: 'SnipSpark',
      role: 'Full-Stack Developer',
      description: 'Developer productivity tool for converting code snippets to visual representations.',
      highlights: ['Code syntax highlighting', 'Auto-language detection', 'Image generation'],
      tech: ['React', 'TypeScript', 'Auto-detection', 'Modern Web'],
      color: '#10b981',
    },
    {
      title: 'Terrascape HQ',
      role: 'Full-Stack Developer',
      description: 'Professional real estate website for startup company.',
      highlights: ['Property listings', 'User management', 'Modern UI/UX'],
      tech: ['React', 'Next.js', 'Modern Web', 'UI/UX'],
      color: '#06b6d4',
    },
    {
      title: 'Khlinx Gadgets',
      role: 'Full-Stack Developer',
      description: 'Complete gadget e-commerce store with modern shopping experience.',
      highlights: ['Product catalog', 'Shopping cart', 'Payment integration', 'Account management'],
      tech: ['Modern E-commerce', 'Payment Integration', 'React', 'Full-Stack'],
      color: '#f97316',
    },
    {
      title: 'Tower Maintenance System',
      role: 'Intern Developer',
      description: 'Comprehensive tower management system with maintenance scheduling.',
      highlights: ['Maintenance scheduling', 'Technician management', 'Analytics dashboard'],
      tech: ['ASP.NET Core MVC', 'C#', 'SQL Server', 'Chart.js'],
      color: '#6366f1',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Featured Projects</Text>
        <Text style={styles.headerSubtitle}>15+ Projects • AI/ML, Full-Stack, Enterprise</Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{projects.length}</Text>
            <Text style={styles.statLabel}>Total Projects</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Categories</Text>
          </View>
        </View>

        {projects.map((project, index) => (
          <View key={index} style={styles.projectCard}>
            <View style={[styles.colorBar, { backgroundColor: project.color }]} />
            
            <View style={styles.projectContent}>
              <View style={styles.projectHeader}>
                <View style={styles.projectTitleSection}>
                  <Text style={styles.projectTitle}>{project.title}</Text>
                  <Text style={styles.projectRole}>{project.role}</Text>
                </View>
              </View>

              <Text style={styles.projectDescription}>{project.description}</Text>

              <View style={styles.highlightsSection}>
                <Text style={styles.highlightsTitle}>Key Features</Text>
                {project.highlights.map((highlight, hIndex) => (
                  <View key={hIndex} style={styles.highlightItem}>
                    <Text style={styles.highlightDot}>•</Text>
                    <Text style={styles.highlightText}>{highlight}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.techSection}>
                <Text style={styles.techTitle}>Technologies</Text>
                <View style={styles.techContainer}>
                  {project.tech.map((tech, tIndex) => (
                    <View
                      key={tIndex}
                      style={[styles.techBadge, { borderColor: project.color }]}
                    >
                      <Text style={[styles.techText, { color: project.color }]}>
                        {tech}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.closingCard}>
          <Text style={styles.closingEmoji}>🚀</Text>
          <Text style={styles.closingText}>WATCH OUT FOR MY NEXT PROJECT!</Text>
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
    fontSize: 13,
    color: '#fff',
    opacity: 0.9,
  },
  content: {
    padding: 16,
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: -6,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginHorizontal: 6,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  projectCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  colorBar: {
    height: 4,
  },
  projectContent: {
    padding: 16,
  },
  projectHeader: {
    marginBottom: 10,
  },
  projectTitleSection: {
    marginBottom: 4,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  projectRole: {
    fontSize: 13,
    color: '#667eea',
    fontWeight: '600',
  },
  projectDescription: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 20,
    marginBottom: 14,
  },
  highlightsSection: {
    marginBottom: 16,
  },
  highlightsTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  highlightDot: {
    fontSize: 14,
    color: '#667eea',
    marginRight: 8,
    fontWeight: 'bold',
  },
  highlightText: {
    flex: 1,
    fontSize: 13,
    color: '#64748b',
    lineHeight: 20,
  },
  techSection: {
    marginTop: 8,
  },
  techTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  techBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1.5,
    margin: 4,
  },
  techText: {
    fontSize: 11,
    fontWeight: '600',
  },
  closingCard: {
    backgroundColor: '#667eea',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  closingEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  closingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
});
