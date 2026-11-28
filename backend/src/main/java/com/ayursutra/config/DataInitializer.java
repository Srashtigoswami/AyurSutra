package com.ayursutra.config;

import com.ayursutra.entity.Patient;
import com.ayursutra.entity.Room;
import com.ayursutra.entity.Therapist;
import com.ayursutra.entity.User;
import com.ayursutra.repository.PatientRepository;
import com.ayursutra.repository.RoomRepository;
import com.ayursutra.repository.TherapistRepository;
import com.ayursutra.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final RoomRepository roomRepository;
    private final TherapistRepository therapistRepository;
    private final PatientRepository patientRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository,
                           RoomRepository roomRepository,
                           TherapistRepository therapistRepository,
                           PatientRepository patientRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roomRepository = roomRepository;
        this.therapistRepository = therapistRepository;
        this.patientRepository = patientRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedUsers();
        seedRooms();
        seedTherapists();
        seedPatients();
    }

    private void seedUsers() {
        createUserIfNotExists(
                "admin",
                "admin.ayursutra@ayursutra.health",
                "System Administrator",
                "Panchakarma!2024",
                User.Role.ADMIN
        );

        createUserIfNotExists(
                "vaidya.ramdas",
                "vaidya.ramdas@ayursutra.health",
                "Dr. Vaidya K. Sreedhar (Ramdas)",
                "Panchakarma!2024",
                User.Role.PHYSICIAN
        );

        createUserIfNotExists(
                "desk.admissions",
                "desk.admissions@ayursutra.health",
                "Front Desk Operations",
                "Panchakarma!2024",
                User.Role.RECEPTIONIST
        );

        createUserIfNotExists(
                "therapist.ananya",
                "therapist.ananya@ayursutra.health",
                "Ananya Sharma (Lead Therapist)",
                "Panchakarma!2024",
                User.Role.THERAPIST
        );
    }

    private void seedRooms() {
        createRoomIfNotExists("Chamber 01: Droni 1A", "PANCHAKARMA");
        createRoomIfNotExists("Chamber 02: Dhara Unit", "SHIRODHARA");
        createRoomIfNotExists("Chamber 03: Steam Chamber", "SWEDANA");
        createRoomIfNotExists("Chamber 04: Basti Suite", "BASTI");
    }

    private void seedTherapists() {
        createTherapistIfNotExists("Suresh Nair", "Kati Basti, Shirodhara, Pizhichil, Njavara Kizhi", 9, "AYUSH / CCIM L3");
        createTherapistIfNotExists("Manoj Kumar", "Synchronized Abhyanga, Bashpa Sweda, Patra Pinda", 7, "Panchakarma Certified");
        createTherapistIfNotExists("Lakshmi Warrier", "Shirodhara, Ksheeradhoomam, Mukha Lepam", 11, "Kerala Traditional Kalari & Ayurveda");
        createTherapistIfNotExists("Deepa Varma", "Nadi Sweda, Udvartana, Lepana", 4, "D.Pharm Ayurveda & Panchakarma");
    }

    private void createUserIfNotExists(String username, String email, String fullName, String rawPassword, User.Role role) {
        if (!userRepository.existsByUsername(username) && !userRepository.existsByEmail(email)) {
            User user = new User();
            user.setUsername(username);
            user.setEmail(email);
            user.setFullName(fullName);
            user.setPasswordHash(passwordEncoder.encode(rawPassword));
            user.setRole(role);
            user.setActive(true);
            userRepository.save(user);
            logger.info("Seeded user [{}] with role [{}]", username, role);
        }
    }

    private void createRoomIfNotExists(String name, String type) {
        if (roomRepository.findByRoomName(name).isEmpty()) {
            Room room = new Room(name, type);
            roomRepository.save(room);
            logger.info("Seeded room [{}]", name);
        }
    }

    private void createTherapistIfNotExists(String name, String specs, int exp, String cert) {
        if (therapistRepository.findAll().stream().noneMatch(t -> t.getFullName().equalsIgnoreCase(name))) {
            Therapist therapist = new Therapist();
            therapist.setFullName(name);
            therapist.setSpecializations(specs);
            therapist.setExperienceYears(exp);
            therapist.setCertification(cert);
            therapist.setAvailable(true);
            therapist.setMaxDailySessions(4);
            therapistRepository.save(therapist);
            logger.info("Seeded therapist [{}]", name);
        }
    }

    private void seedPatients() {
        if (patientRepository.count() == 0) {
            createPatientIfNotExists(
                    "AYS-00001", "Aarav", "Sharma", LocalDate.of(1990, 5, 15),
                    Patient.Gender.MALE, "9876543210", "aarav.sharma@example.com",
                    "102 Vasant Kunj, New Delhi", "Sunita Sharma", "9876543211",
                    "O+", "Kati Graha (Lower back stiffness) with lumbar radiculopathy", "None"
            );
            createPatientIfNotExists(
                    "AYS-00002", "Meera", "Nambiar", LocalDate.of(1982, 8, 22),
                    Patient.Gender.FEMALE, "9876543220", "meera.n@example.com",
                    "44 Green Glen Layout, Bengaluru", "Ramesh Nambiar", "9876543221",
                    "B+", "Greeva Stambha (Cervical Spondylosis) with tension headaches", "Penicillin"
            );
            createPatientIfNotExists(
                    "AYS-00003", "Vikram", "Patel", LocalDate.of(1974, 11, 3),
                    Patient.Gender.MALE, "9876543230", "vikram.patel@example.com",
                    "12 Race Course Road, Ahmedabad", "Priya Patel", "9876543231",
                    "A+", "Chronic mental exhaustion, Anidra (Insomnia), Vata imbalance", "Dust mites"
            );
            logger.info("Seeded initial clinical patient dossiers");
        }
    }

    private void createPatientIfNotExists(String patientId, String firstName, String lastName,
                                          LocalDate dob, Patient.Gender gender, String phone,
                                          String email, String address, String ecName,
                                          String ecPhone, String bloodGroup, String medicalHistory,
                                          String allergies) {
        Patient p = new Patient();
        p.setPatientId(patientId);
        p.setFirstName(firstName);
        p.setLastName(lastName);
        p.setDateOfBirth(dob);
        p.setGender(gender);
        p.setPhone(phone);
        p.setEmail(email);
        p.setAddress(address);
        p.setEmergencyContactName(ecName);
        p.setEmergencyContactPhone(ecPhone);
        p.setBloodGroup(bloodGroup);
        p.setMedicalHistory(medicalHistory);
        p.setAllergies(allergies);
        patientRepository.save(p);
    }
}
