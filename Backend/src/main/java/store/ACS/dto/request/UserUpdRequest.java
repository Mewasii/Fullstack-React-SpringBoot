package store.ACS.dto.request;

import java.util.List;
import java.util.Set;

import javax.management.relation.Role;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)
public class UserUpdRequest {
	String password;
	String fullname;
	String email;
	String phone;
	List<String> roles;
	Boolean active;
}
