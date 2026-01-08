package com.example.gestionclasses.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ClasseDetailsDTO {
    private Long id;
    private String nom;
    private List<SubjectDetailDTO> subjects;
}
