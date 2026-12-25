package com.vistula.expensetracker;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/entries")
public class ExpenseEntryController {

    private final ExpenseEntryRepository repository;

    public ExpenseEntryController(ExpenseEntryRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<ExpenseEntry> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ExpenseEntry getById(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Entry not found"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ExpenseEntry create(@RequestBody ExpenseEntry entry) {
        validate(entry);
        entry.setId(null);
        return repository.save(entry);
    }

    @PutMapping("/{id}")
    public ExpenseEntry update(@PathVariable Long id,
                               @RequestBody ExpenseEntry entry) {
        ExpenseEntry existing = getById(id);
        validate(entry);

        existing.setDescription(entry.getDescription());
        existing.setAmount(entry.getAmount());
        existing.setCategory(entry.getCategory());
        existing.setType(entry.getType());
        existing.setDate(entry.getDate());

        return repository.save(existing);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        repository.delete(getById(id));
    }

    private void validate(ExpenseEntry entry) {
        if (entry.getDescription() == null
                || entry.getDescription().isBlank()
                || entry.getAmount() == null
                || entry.getAmount().signum() <= 0
                || entry.getCategory() == null
                || entry.getCategory().isBlank()
                || entry.getType() == null
                || entry.getDate() == null) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid entry");
        }
    }
}