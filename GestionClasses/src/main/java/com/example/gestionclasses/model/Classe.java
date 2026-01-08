package com.example.gestionclasses.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Classe implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;

    @ElementCollection
    private List<Long> etudiantIds = new ArrayList<>();

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    private List<MatiereProf> matieres = new ArrayList<>();

    public void addEtudiant(Long etudiantId) {
        if (etudiantIds.size() >= 20) {
            throw new RuntimeException("Une classe ne peut pas avoir plus de 20 étudiants.");
        }
        etudiantIds.add(etudiantId);
    }

    public void addMatiere(MatiereProf matiere) {
        if (matieres.size() >= 12) {
            throw new RuntimeException("Une classe ne peut pas avoir plus de 12 matières.");
        }
        matieres.add(matiere);
    }
}
