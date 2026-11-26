import { q, type Course } from "./types";

export const cloudAws: Course = {
  id: "cloud-aws",
  title: "Cloud Computing with AWS",
  category: "Cloud computing",
  difficulty: "Intermediate",
  duration: "20 hours",
  description: "Learn the core building blocks of the cloud on AWS: identity, compute, storage, networking, databases and serverless.",
  lessons: [
    {
      title: "What is cloud computing?", videoId: "M988_fsOSWo", minutes: 6,
      summary: "What the cloud is, why organisations use it and the main service models.",
      points: ["Cloud computing delivers computing resources over the internet on demand.", "You pay for what you use instead of buying hardware up front.", "IaaS, PaaS and SaaS describe how much the provider manages for you."],
      quiz: [
        q("What is a key advantage of cloud computing?", ["You must buy servers in advance", "You pay only for what you use", "It works without the internet", "It removes the need for software"], 1),
        q("Which model gives you ready-to-use software over the internet?", ["IaaS", "PaaS", "SaaS", "On-premises"], 2),
      ],
    },
    {
      title: "AWS global infrastructure", videoId: "0hlZvybbaGk", minutes: 6,
      summary: "How AWS is organised into regions, availability zones and edge locations.",
      points: ["A region is a geographic area that contains several availability zones.", "An availability zone is one or more separate data centres.", "Spreading a system across zones keeps it running if one fails."],
      quiz: [
        q("What is an availability zone?", ["One or more separate data centres within a region", "A pricing plan", "A type of database", "A user account"], 0),
        q("Why deploy across more than one availability zone?", ["To lower the screen brightness", "To use fewer passwords", "To avoid using the internet", "To stay available if one zone fails"], 3),
      ],
    },
    {
      title: "Identity and access with IAM", videoId: "hAk-7ImN6iM", minutes: 19,
      summary: "Controlling who can do what in an AWS account with users, roles and policies.",
      points: ["IAM policies define which actions are allowed on which resources.", "Roles give temporary permissions to people or services.", "Give only the permissions that are needed: the principle of least privilege."],
      quiz: [
        q("What does the principle of least privilege mean?", ["Give everyone administrator access", "Give only the permissions needed for the task", "Share one password across the team", "Disable all logins"], 1),
        q("What does an IAM policy describe?", ["The monthly bill", "The server's memory size", "Allowed or denied actions on resources", "The region's location"], 2),
      ],
    },
    {
      title: "Virtual servers with EC2", videoId: "8TlukLu11Yo", minutes: 22,
      summary: "Launching and sizing virtual machines in the cloud.",
      points: ["An EC2 instance is a virtual server you can start and stop on demand.", "Instance types offer different mixes of CPU, memory and storage.", "Security groups act as a firewall for each instance."],
      quiz: [
        q("What is an EC2 instance?", ["A virtual server", "A storage bucket", "A user role", "A billing report"], 0),
        q("What controls the network traffic allowed to reach an instance?", ["The instance name", "The region", "The key pair's colour", "A security group"], 3),
      ],
    },
    {
      title: "Object storage with S3", videoId: "mDRoyPFJvlU", minutes: 10,
      summary: "Storing and retrieving files of any size in buckets.",
      points: ["S3 stores files as objects inside buckets.", "Bucket names must be globally unique.", "Buckets are private by default; access is granted explicitly."],
      quiz: [
        q("What does S3 store data in?", ["Tables", "Buckets", "Instances", "Queues"], 1),
        q("What is true about a new S3 bucket by default?", ["It is public to everyone", "It deletes files daily", "It is private", "It can hold only images"], 2),
      ],
    },
    {
      title: "Networking with VPC", videoId: "7_NNlnH7sAg", minutes: 10,
      summary: "Building a private network in the cloud with subnets and gateways.",
      points: ["A VPC is your own isolated network inside AWS.", "Public subnets can reach the internet; private subnets cannot be reached from it directly.", "An internet gateway connects a VPC to the internet."],
      quiz: [
        q("What is a VPC?", ["An isolated virtual network in AWS", "A type of virtual server", "A storage class", "A support plan"], 0),
        q("What connects a VPC to the internet?", ["A security key", "An S3 bucket", "An IAM role", "An internet gateway"], 3),
      ],
    },
    {
      title: "Databases: RDS and DynamoDB", videoId: "b2nqgUiLgvw", minutes: 4,
      summary: "Choosing between a managed relational database and a NoSQL key-value store.",
      points: ["RDS runs managed relational databases that use SQL.", "DynamoDB is a managed NoSQL database for key-value and document data.", "Choose by the shape of your data and how you query it."],
      quiz: [
        q("Which service is a managed relational database?", ["DynamoDB", "RDS", "S3", "Lambda"], 1),
        q("DynamoDB is best described as…", ["A virtual server", "A file system", "A NoSQL key-value and document database", "A network firewall"], 2),
      ],
    },
    {
      title: "Serverless with Lambda", videoId: "e1tkFsFOBHA", minutes: 16,
      summary: "Running code in response to events without managing servers.",
      points: ["Lambda runs your function only when an event triggers it.", "You do not manage or patch any servers.", "You are billed for the time your code actually runs."],
      quiz: [
        q("What starts a Lambda function?", ["An event or trigger", "A manual server reboot", "A monthly timer only", "A hardware switch"], 0),
        q("How is Lambda billed?", ["Per server per month", "Per user account", "A fixed yearly fee", "For the time your code runs"], 3),
      ],
    },
  ],
};
