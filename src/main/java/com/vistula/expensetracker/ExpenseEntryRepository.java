package com.vistula.expensetracker;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ExpenseEntryRepository 
        extends JpaRepository<ExpenseEntry, Long> {
}