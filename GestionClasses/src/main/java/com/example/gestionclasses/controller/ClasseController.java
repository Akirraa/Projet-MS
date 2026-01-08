package com.example.gestionclasses.controller;

import com.example.gestionclasses.model.Classe;
import com.example.gestionclasses.service.ClasseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/classes")
@RequiredArgsConstructor
public class ClasseController {

    private final ClasseService classeService;

    @GetMapping
    public List<Classe> getAllClasses() {
        return classeService.getAllClasses();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Classe> getClasseById(@PathVariable Long id) {
        return ResponseEntity.ok(classeService.getClasseById(id));
    }

    @GetMapping("/{id}/details")
    public ResponseEntity<com.example.gestionclasses.dto.ClasseDetailsDTO> getClasseDetails(@PathVariable Long id) {
        return ResponseEntity.ok(classeService.getClasseDetails(id));
    }

    @PostMapping
    public Classe createClasse(@RequestBody Classe classe) {
        return classeService.createClasse(classe);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Classe> updateClasse(@PathVariable Long id, @RequestBody Classe classe) {
        return ResponseEntity.ok(classeService.updateClasse(id, classe));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteClasse(@PathVariable Long id) {
        classeService.deleteClasse(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{classeId}/etudiants/{etudiantId}")
    public ResponseEntity<Classe> addEtudiant(@PathVariable Long classeId, @PathVariable Long etudiantId) {
        return ResponseEntity.ok(classeService.addEtudiantToClasse(classeId, etudiantId));
    }

    @PostMapping("/{classeId}/matieres")
    public ResponseEntity<Classe> addMatiere(@PathVariable Long classeId, 
                                            @RequestParam String nomMatiere, 
                                            @RequestParam Long profId) {
        return ResponseEntity.ok(classeService.addMatiereToClasse(classeId, nomMatiere, profId));
    }
}
