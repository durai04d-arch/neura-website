import { q, type Course } from "./types";

export const iotEssentials: Course = {
  id: "iot-essentials",
  title: "IoT Essentials",
  category: "Connected technology",
  difficulty: "Beginner",
  duration: "20 hours",
  description: "Explore how connected devices sense, communicate and act, from sensors and microcontrollers to protocols and security.",
  lessons: [
    {
      title: "What is the Internet of Things?", videoId: "6mBO2vqLv38", minutes: 6,
      summary: "What makes a device part of the IoT and how connected things create value.",
      points: ["IoT connects physical devices to the internet so they can share data.", "A typical system senses, sends, processes and then acts.", "Smart homes, wearables and connected factories are everyday examples."],
      quiz: [
        q("What makes an ordinary object an IoT device?", ["It is made of metal", "It has a screen", "It can collect and exchange data over a network", "It uses batteries"], 2),
        q("Which is an example of IoT?", ["A smart thermostat controlled from a phone", "A paper notebook", "A wired desk lamp with a switch", "A printed map"], 0),
      ],
    },
    {
      title: "IoT architecture", videoId: "KeaeuUcw02Q", minutes: 12,
      summary: "The layers of an IoT system, from the device to the application people use.",
      points: ["The perception layer holds sensors and actuators.", "The network layer carries data between devices, gateways and the cloud.", "The application layer turns the data into something a person can use."],
      quiz: [
        q("Which layer contains the sensors?", ["Application layer", "Perception layer", "Network layer", "Business layer"], 1),
        q("What is the job of the network layer?", ["Displaying dashboards", "Measuring temperature", "Storing passwords", "Moving data between devices and the cloud"], 3),
      ],
    },
    {
      title: "Sensors and actuators", videoId: "NjWqTquS4_k", minutes: 5,
      summary: "How devices measure the physical world and how they change it.",
      points: ["A sensor converts a physical quantity into an electrical signal.", "An actuator converts an electrical signal into physical action.", "Together they close the loop between sensing and acting."],
      quiz: [
        q("Which component is an actuator?", ["Temperature sensor", "Light sensor", "Motor", "Humidity sensor"], 2),
        q("What does a sensor do?", ["Converts a physical quantity into a signal", "Moves a mechanical part", "Stores data in the cloud", "Supplies power"], 0),
      ],
    },
    {
      title: "Microcontrollers: Arduino and ESP32", videoId: "tfcyW0Yi_OQ", minutes: 3,
      summary: "The small computers at the heart of IoT projects and how two popular boards differ.",
      points: ["A microcontroller reads inputs, runs a program and drives outputs.", "The ESP32 includes built-in Wi-Fi and Bluetooth.", "The Arduino Uno is simple and well suited to first projects."],
      quiz: [
        q("Which board has Wi-Fi and Bluetooth built in?", ["Arduino Uno", "ESP32", "Neither", "Both"], 1),
        q("What is the main role of a microcontroller in an IoT device?", ["Charging the battery", "Displaying web pages", "Cooling the circuit", "Running the program that reads sensors and controls outputs"], 3),
      ],
    },
    {
      title: "Wireless communication for IoT", videoId: "V7E6ytEttsA", minutes: 14,
      summary: "Choosing between Wi-Fi, Bluetooth, Zigbee and LoRa for a connected device.",
      points: ["Wi-Fi offers high data rates but uses more power.", "Bluetooth Low Energy suits short-range, battery-powered devices.", "LoRa trades data rate for very long range and low power."],
      quiz: [
        q("Which technology is designed for very long range at low power?", ["Wi-Fi", "Bluetooth", "LoRa", "USB"], 2),
        q("What is a drawback of Wi-Fi for battery-powered sensors?", ["Higher power use", "It cannot reach the internet", "It only works outdoors", "It carries very little data"], 0),
      ],
    },
    {
      title: "MQTT messaging", videoId: "EZAhu31jSUg", minutes: 8,
      summary: "The lightweight publish and subscribe protocol most IoT devices use to talk.",
      points: ["Devices publish messages to topics and subscribe to the topics they need.", "A broker receives every message and forwards it to subscribers.", "MQTT is lightweight, which suits small devices and weak networks."],
      quiz: [
        q("What does the MQTT broker do?", ["Measures sensor values", "Routes messages from publishers to subscribers", "Powers the devices", "Encrypts the hard disk"], 1),
        q("How does a device receive messages in MQTT?", ["By polling a web page", "By email", "By scanning a QR code", "By subscribing to a topic"], 3),
      ],
    },
    {
      title: "Edge computing", videoId: "3hScMLH7B4o", minutes: 3,
      summary: "Why some processing happens close to the device instead of in a distant data centre.",
      points: ["Edge computing processes data near where it is produced.", "It lowers response time and the amount of data sent to the cloud.", "It keeps working when the internet connection is weak."],
      quiz: [
        q("What is the main benefit of processing data at the edge?", ["Larger storage", "Brighter displays", "Faster response with less data sent to the cloud", "Cheaper sensors"], 2),
        q("Where does edge computing take place?", ["Close to the devices that produce the data", "Only in central data centres", "On the user's paper records", "Inside the power grid"], 0),
      ],
    },
    {
      title: "IoT security basics", videoId: "7zWVxrjjIpE", minutes: 14,
      summary: "The common weaknesses of connected devices and the habits that protect them.",
      points: ["Default passwords are one of the most common weaknesses.", "Devices need regular firmware updates to fix known flaws.", "Data should be encrypted while it travels across the network."],
      quiz: [
        q("What should be changed first on a new IoT device?", ["Its colour", "The default password", "Its serial number", "The power cable"], 1),
        q("Why are firmware updates important?", ["They make the device heavier", "They remove the need for passwords", "They increase battery size", "They fix known security flaws"], 3),
      ],
    },
  ],
  capstone: {
    title: "Simulate a smart room monitor",
    brief: "Write a Python program that simulates a temperature and humidity sensor in a room and controls a fan automatically.",
    language: "python",
    requirements: [
      "Simulates at least 20 temperature and humidity readings over time.",
      "Turns a fan on above one temperature and off below a lower one, so it does not flicker.",
      "Records an alert whenever a reading goes outside a safe range.",
      "Prints the minimum, maximum and average of each measurement.",
      "Is organised into functions for reading, deciding and reporting.",
    ],
    starterCode: "# Smart room monitor — final project\nimport random\n\ndef read_sensor(step):\n    \"\"\"Return a simulated (temperature, humidity) reading.\"\"\"\n    return 24 + random.uniform(-1, 1), 50 + random.uniform(-5, 5)\n\ndef decide_fan(temperature, fan_on):\n    \"\"\"Return True when the fan should be running.\"\"\"\n    return fan_on\n\nfan_on = False\nfor step in range(5):\n    temperature, humidity = read_sensor(step)\n    fan_on = decide_fan(temperature, fan_on)\n    print(step, round(temperature, 1), round(humidity, 1), fan_on)\n",
  },
};
