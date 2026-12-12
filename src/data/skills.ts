export const skillGroups: readonly { name: string; skills: readonly string[] }[] = [
  {
    name: "Backend",
    skills: [
      "PHP 8 (OOP/MVC)",
      "Laravel",
      "Eloquent",
      "Horizon (queues & jobs)",
      "REST APIs",
      "Webhooks",
      "CodeIgniter",
      "Node.js",
    ],
  },
  {
    name: "Frontend",
    skills: ["Angular", "React.js", "Vue.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS"],
  },
  {
    name: "Databases",
    skills: ["MySQL", "MongoDB", "DynamoDB"],
  },
  {
    name: "Cloud & DevOps",
    skills: [
      "AWS (EC2, S3, RDS, Lambda, API Gateway)",
      "GCP",
      "Docker",
      "Terraform",
      "GitHub Actions CI/CD",
      "Envoyer",
      "NGINX",
      "Linux",
      "Git",
    ],
  },
  {
    name: "Security & Payments",
    skills: [
      "Laravel Sanctum",
      "Social sign-in",
      "RBAC",
      "Authenticated webhooks",
      "Stripe (webhook signature verification, idempotency, audit trails)",
      "OS & PHP security upgrades",
    ],
  },
  {
    name: "Quality & Process",
    skills: [
      "PHPUnit",
      "Code review",
      "Agile/Scrum",
      "Jira",
      "Technical documentation",
      "Team leadership",
    ],
  },
];
