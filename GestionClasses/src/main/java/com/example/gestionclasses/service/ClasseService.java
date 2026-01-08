package com.example.gestionclasses.service;

import com.example.gestionclasses.client.EtudiantClient;
import com.example.gestionclasses.client.ProfesseurClient;
import com.example.gestionclasses.model.Classe;
import com.example.gestionclasses.model.MatiereProf;
import com.example.gestionclasses.repository.ClasseRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ClasseService {

    private final ClasseRepository classeRepository;
    private final EtudiantClient etudiantClient;
    private final ProfesseurClient professeurClient;

    public List<Classe> getAllClasses() {
        return classeRepository.findAll();
    }

    public Classe getClasseById(Long id) {
        return classeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Classe non trouvée"));
    }

    public com.example.gestionclasses.dto.ClasseDetailsDTO getClasseDetails(Long id) {
        Classe classe = getClasseById(id);
        
        List<Map<String, Object>> etudiantsDetails = new java.util.ArrayList<>();
        for (Long eid : classe.getEtudiantIds()) {
            try {
                etudiantsDetails.add(etudiantClient.getEtudiantById(eid));
            } catch (Exception e) {
                Map<String, Object> errorMap = new java.util.HashMap<>();
                errorMap.put("id", eid);
                errorMap.put("error", "Non disponible");
                etudiantsDetails.add(errorMap);
            }
        }

        List<com.example.gestionclasses.dto.SubjectDetailDTO> subjects = new java.util.ArrayList<>();
        for (MatiereProf m : classe.getMatieres()) {
             Map<String, Object> prof = null;
             try {
                 prof = professeurClient.getProfesseurById(m.getProfId());
             } catch (Exception e) {
                 Map<String, Object> errorMap = new java.util.HashMap<>();
                 errorMap.put("id", m.getProfId());
                 errorMap.put("error", "Non disponible");
                 prof = errorMap;
             }
             
             subjects.add(com.example.gestionclasses.dto.SubjectDetailDTO.builder()
                     .nomMatiere(m.getNomMatiere())
                     .professeur(prof)
                     .etudiants(etudiantsDetails)
                     .build());
        }

        return com.example.gestionclasses.dto.ClasseDetailsDTO.builder()
                .id(classe.getId())
                .nom(classe.getNom())
                .subjects(subjects)
                .build();
    }

    public Classe createClasse(Classe classe) {
        return classeRepository.save(classe);
    }

    public Classe updateClasse(Long id, Classe updatedClasse) {
        Classe existing = getClasseById(id);
        existing.setNom(updatedClasse.getNom());
        
        // Update EtudiantIds
        existing.setEtudiantIds(updatedClasse.getEtudiantIds());

        // Update Matieres (Merge to avoid Hibernate specific 'A collection with cascade="all-delete-orphan" was no longer referenced' error)
        if (existing.getMatieres() == null) {
            existing.setMatieres(new java.util.ArrayList<>());
        }
        existing.getMatieres().clear();
        if (updatedClasse.getMatieres() != null) {
            existing.getMatieres().addAll(updatedClasse.getMatieres());
        }
        
        return classeRepository.save(existing);
    }

    public void deleteClasse(Long id) {
        classeRepository.deleteById(id);
    }

    @CircuitBreaker(name = "default", fallbackMethod = "etudiantFallback")
    @Retry(name = "default")
    public Classe addEtudiantToClasse(Long classeId, Long etudiantId) {
        Classe classe = getClasseById(classeId);
        
        // Check if student exists
        Map<String, Object> etudiant = etudiantClient.getEtudiantById(etudiantId);
        if (etudiant == null) {
            throw new RuntimeException("Étudiant non trouvé");
        }

        classe.addEtudiant(etudiantId);
        return classeRepository.save(classe);
    }

    @CircuitBreaker(name = "default", fallbackMethod = "professeurFallback")
    @Retry(name = "default")
    public Classe addMatiereToClasse(Long classeId, String matiereName, Long profId) {
        Classe classe = getClasseById(classeId);
        
        // Check if prof exists and teaches the subject
        Map<String, Object> prof = professeurClient.getProfesseurById(profId);
        if (prof == null) {
            throw new RuntimeException("Professeur non trouvé");
        }
        
        String matiereProf = (String) prof.get("matiere");
        if (!matiereName.equalsIgnoreCase(matiereProf)) {
            throw new RuntimeException("Ce professeur n'enseigne pas cette matière.");
        }

        MatiereProf mp = new MatiereProf();
        mp.setNomMatiere(matiereName);
        mp.setProfId(profId);
        
        classe.addMatiere(mp);
        return classeRepository.save(classe);
    }

    public Classe etudiantFallback(Long classeId, Long etudiantId, Throwable t) {
        throw new RuntimeException("Le service de gestion des étudiants est actuellement indisponible. Veuillez réessayer plus tard.");
    }

    public Classe professeurFallback(Long classeId, String matiereName, Long profId, Throwable t) {
        throw new RuntimeException("Le service de gestion des professeurs est actuellement indisponible. Veuillez réessayer plus tard.");
    }
}
